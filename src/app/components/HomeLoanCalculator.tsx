"use client";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  PieLabelRenderProps,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ComposedChart,
  Line,
} from "recharts";
import { useState, useEffect, useMemo } from "react";
import { ChevronDown, ChevronUp, Settings } from "lucide-react";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

type AmortizationRow = {
  month: number;
  principal: number;
  interest: number;
  balance: number;
  emi: number;
};

type BarData = {
  year: string;
  principal: number;
  interest: number;
  balance: number;
};

type LoanConfig = {
  loanType: string;
  defaultAmount: number;
  defaultInterest: number;
  defaultTenureYears: number;
  icon: string;
  description: string;
  processingFeeRate: number;
  maxProcessingFee: number;
  prepaymentCharges: number;
  maxAmount: number;
  minRate: number;
  maxRate: number;
  maxTenure: number;
};

const loanConfigs: Record<string, LoanConfig> = {
  'home': {
    loanType: 'Home Loan',
    defaultAmount: 5000000,
    defaultInterest: 8.5,
    defaultTenureYears: 20,
    description: 'Calculate your home loan EMI with competitive interest rates',
    processingFeeRate: 0.5,
    maxProcessingFee: 50000,
    prepaymentCharges: 2.0,
    maxAmount: 50000000,
    minRate: 6.5,
    maxRate: 12,
    maxTenure: 30
  },
  'personal': {
    loanType: 'Personal Loan',
    defaultAmount: 500000,
    defaultInterest: 12.0,
    defaultTenureYears: 5,
    description: 'Plan your personal loan repayments with flexible tenure options',
    processingFeeRate: 2.0,
    maxProcessingFee: 25000,
    prepaymentCharges: 4.0,
    maxAmount: 4000000,
    minRate: 10,
    maxRate: 24,
    maxTenure: 7
  },
  'education': {
    loanType: 'Education Loan',
    defaultAmount: 1000000,
    defaultInterest: 9.5,
    defaultTenureYears: 15,
    description: 'Invest in your education with affordable EMI options',
    processingFeeRate: 1.0,
    maxProcessingFee: 15000,
    prepaymentCharges: 0,
    maxAmount: 10000000,
    minRate: 8,
    maxRate: 15,
    maxTenure: 20
  },
  'car': {
    loanType: 'Car Loan',
    defaultAmount: 800000,
    defaultInterest: 8.0,
    defaultTenureYears: 7,
    description: 'Drive your dream car with easy EMI calculations',
    processingFeeRate: 1.5,
    maxProcessingFee: 20000,
    prepaymentCharges: 3.0,
    maxAmount: 5000000,
    minRate: 7,
    maxRate: 14,
    maxTenure: 10
  }
};

function GenericEmiCalculator({
  loanType,
  defaultAmount,
  defaultInterest,
  defaultTenureYears,
  config,
}: {
  loanType: string;
  defaultAmount: number;
  defaultInterest: number;
  defaultTenureYears: number;
  config: LoanConfig;
}) {
  const [loanAmount, setLoanAmount] = useState<number>(Math.max(defaultAmount || 1000000, 0));
  const [interestRate, setInterestRate] = useState<number>(Math.max(defaultInterest || 8.5, 0));
  const [loanTenureYears, setLoanTenureYears] = useState<number>(Math.max(defaultTenureYears || 20, 0));
  const [loanTenureMonths, setLoanTenureMonths] = useState<number>(0);
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');
  const [totalTenureMonths, setTotalTenureMonths] = useState<number>(0);
  
  // Advanced options
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [extraPaymentPerYear, setExtraPaymentPerYear] = useState<number>(0);
  const [stepUpAmount, setStepUpAmount] = useState<number>(0);
  
  // New advanced features
  const [showEarlyClosure, setShowEarlyClosure] = useState<boolean>(false);
  const [showCurrencyConverter, setShowCurrencyConverter] = useState<boolean>(false);
  const [showInflationAdjuster, setShowInflationAdjuster] = useState<boolean>(false);
  const [showBreakEvenAnalysis, setShowBreakEvenAnalysis] = useState<boolean>(false);
  
  // Early closure settings
  const [earlyClosureMonth, setEarlyClosureMonth] = useState<number>(60);
  
  // Currency converter settings
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');
  const [exchangeRate, setExchangeRate] = useState<number>(83.5);
  
  // Inflation adjuster settings
  const [inflationRate, setInflationRate] = useState<number>(6);
  
  // Break-even analysis settings
  const [refinanceRate, setRefinanceRate] = useState<number>(7.5);
  const [refinancingCost, setRefinancingCost] = useState<number>(50000);
  
  // Fees
  const [processingFee, setProcessingFee] = useState<number>(0);
  const [otherCharges, setOtherCharges] = useState<number>(0);

  // Reset values when loan type changes
  useEffect(() => {
    setLoanAmount(Math.max(defaultAmount || 1000000, 0));
    setInterestRate(Math.max(defaultInterest || 8.5, 0));
    setLoanTenureYears(Math.max(defaultTenureYears || 20, 0));
    setLoanTenureMonths(0);
    setTotalTenureMonths(0);
    setTenureType('years');
    setExtraPaymentPerYear(0);
    setStepUpAmount(0);
    
    // Calculate default processing fee
    const defaultProcessingFee = Math.min(
      (defaultAmount * config.processingFeeRate) / 100,
      config.maxProcessingFee
    );
    setProcessingFee(defaultProcessingFee);
    setOtherCharges(0);
  }, [defaultAmount, defaultInterest, defaultTenureYears, config]);

  // Update processing fee when loan amount changes
  useEffect(() => {
    const calculatedFee = Math.min(
      (loanAmount * config.processingFeeRate) / 100,
      config.maxProcessingFee
    );
    setProcessingFee(calculatedFee);
  }, [loanAmount, config.processingFeeRate, config.maxProcessingFee]);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Memoized calculations
  const { emi, totalPayment, totalInterest, chartData, amortizationSchedule, barData, totalCost, timeSaved } = useMemo(() => {
    const principal = Math.max(loanAmount, 0);
    const monthlyRate = Math.max(interestRate, 0) / 1200;
    const tenureMonths = tenureType === 'years' 
      ? Math.max(loanTenureYears * 12 + loanTenureMonths, 0)
      : Math.max(totalTenureMonths, 0);

    let emiValue = 0;
    let totalPay = 0;
    let interest = 0;
    let totalCostValue = 0;
    let timeSavedMonths = 0;
    const emptyChartData: ChartData[] = [];
    const emptySchedule: AmortizationRow[] = [];
    const emptyBarData: BarData[] = [];

    if (tenureMonths > 0 && monthlyRate > 0 && principal > 0) {
      emiValue = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1);
      
      // Calculate with extra payments and step-up
      let balance = principal;
      let totalPayments = 0;
      let totalInterestPaid = 0;
      let month = 0;
      let currentEmi = emiValue;
      
      while (balance > 0 && month < tenureMonths * 2) { // Safety limit
        month++;
        const interestPayment = balance * monthlyRate;
        let principalPayment = currentEmi - interestPayment;
        
        // Add extra payment once per year
        if (extraPaymentPerYear > 0 && month % 12 === 0) {
          principalPayment += extraPaymentPerYear;
        }
        
        // Apply step-up annually
        if (stepUpAmount > 0 && month % 12 === 0 && month > 12) {
          currentEmi += stepUpAmount;
          principalPayment = currentEmi - interestPayment;
        }
        
        if (principalPayment > balance) {
          principalPayment = balance;
          currentEmi = principalPayment + interestPayment;
        }
        
        balance -= principalPayment;
        totalPayments += currentEmi;
        totalInterestPaid += interestPayment;
        
        if (balance <= 0) break;
      }
      
      totalPay = totalPayments;
      interest = totalInterestPaid;
      timeSavedMonths = Math.max(0, tenureMonths - month);
      totalCostValue = totalPay + processingFee + otherCharges;
    }

    const chartData = [
      { name: "Principal", value: principal },
      { name: "Interest", value: interest },
      { name: "Fees & Charges", value: processingFee + otherCharges },
    ];

    // Generate amortization schedule
    const generateAmortizationSchedule = () => {
      if (tenureMonths <= 0 || monthlyRate <= 0 || principal <= 0) {
        return { schedule: emptySchedule, yearlyBar: emptyBarData };
      }

      let balance = principal;
      const schedule: AmortizationRow[] = [];
      const yearlyBar: BarData[] = [];

      let principalYear = 0;
      let interestYear = 0;
      let yearCount = 1;
      let currentEmi = emiValue;

      for (let month = 1; month <= tenureMonths && balance > 0; month++) {
        const interestPayment = balance * monthlyRate;
        let principalPayment = currentEmi - interestPayment;
        let monthlyEmi = currentEmi;
        
        // Add extra payment once per year
        if (extraPaymentPerYear > 0 && month % 12 === 0) {
          principalPayment += extraPaymentPerYear;
          monthlyEmi += extraPaymentPerYear;
        }
        
        // Apply step-up annually
        if (stepUpAmount > 0 && month % 12 === 0 && month > 12) {
          currentEmi += stepUpAmount;
          principalPayment = currentEmi - interestPayment;
          monthlyEmi = currentEmi;
        }
        
        if (principalPayment > balance) {
          principalPayment = balance;
          monthlyEmi = principalPayment + interestPayment;
        }
        
        balance = Math.max(balance - principalPayment, 0);

        // Add to schedule if it's first month, last month, or yearly
        if (month === 1 || balance === 0 || month % 12 === 0) {
          schedule.push({
            month,
            principal: principalPayment,
            interest: interestPayment,
            balance,
            emi: monthlyEmi,
          });
        }

        principalYear += principalPayment;
        interestYear += interestPayment;

        // Determine grouping based on tenure type
        const shouldAddToBar = tenureType === 'months' 
          ? (month % Math.max(1, Math.floor(tenureMonths / 12)) === 0 || balance === 0)
          : (month % 12 === 0 || balance === 0);

        if (shouldAddToBar) {
          const label = tenureType === 'months' && tenureMonths <= 24
            ? `Month ${month}`
            : `Year ${yearCount}`;
            
          yearlyBar.push({
            year: label,
            principal: Math.round(principalYear),
            interest: Math.round(interestYear),
            balance: Math.round(balance),
          });
          
          if (tenureType === 'years' || tenureMonths > 24) {
            yearCount++;
          }
          
          principalYear = 0;
          interestYear = 0;
          
          if (balance === 0) break;
        }
      }

      return { schedule, yearlyBar };
    };

    const { schedule, yearlyBar } = generateAmortizationSchedule();

    return {
      emi: emiValue,
      totalPayment: totalPay,
      totalInterest: interest,
      totalCost: totalCostValue,
      timeSaved: timeSavedMonths,
      chartData,
      amortizationSchedule: schedule,
      barData: yearlyBar,
    };
  }, [loanAmount, interestRate, loanTenureYears, loanTenureMonths, totalTenureMonths, tenureType, extraPaymentPerYear, stepUpAmount, processingFee, otherCharges]);

  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const handleAmountChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, 0), config.maxAmount);
    setLoanAmount(sanitizedValue);
  };

  const handleRateChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, config.minRate), config.maxRate);
    setInterestRate(sanitizedValue);
  };

  const handleYearsChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, 0), config.maxTenure);
    setLoanTenureYears(sanitizedValue);
  };

  const handleMonthsChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, 0), 11);
    setLoanTenureMonths(sanitizedValue);
  };

  const handleTotalMonthsChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, 1), config.maxTenure * 12);
    setTotalTenureMonths(sanitizedValue);
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: PieLabelRenderProps) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    );
  };

  const renderSlider = (
    label: string,
    value: number,
    min: number,
    max: number,
    step: number,
    unit: string,
    onChange: (val: number) => void
  ) => (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <label className="text-black font-medium">{label}</label>
        <div className="flex items-center">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value || 0}
            onChange={(e) => {
              const newValue = Number(e.target.value);
              if (!isNaN(newValue)) {
                onChange(newValue);
              }
            }}
            className="w-24 border rounded p-1 text-sm text-black"
          />
          <span className="ml-1 text-black">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value || 0}
        onChange={(e) => {
          const newValue = Number(e.target.value);
          if (!isNaN(newValue)) {
            onChange(newValue);
          }
        }}
        className="w-full h-2 bg-gray-300 rounded-lg accent-blue-600 cursor-pointer"
      />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {renderSlider("Loan Amount", loanAmount, 50000, config.maxAmount, 50000, "₹", handleAmountChange)}
            {renderSlider("Interest Rate", interestRate, config.minRate, config.maxRate, 0.1, "%", handleRateChange)}
            
            {/* Tenure Selection */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <label className="text-black font-medium">Loan Tenure</label>
                <div className="flex items-center gap-4">
                  <div className="flex border rounded-md">
                    <button
                      type="button"
                      onClick={() => setTenureType('years')}
                      className={`px-3 py-1 text-sm ${
                        tenureType === 'years' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-700'
                      } rounded-l-md`}
                    >
                      Years
                    </button>
                    <button
                      type="button"
                      onClick={() => setTenureType('months')}
                      className={`px-3 py-1 text-sm ${
                        tenureType === 'months' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-700'
                      } rounded-r-md`}
                    >
                      Months
                    </button>
                  </div>
                </div>
              </div>
              
              {tenureType === 'years' ? (
                <>
                  {renderSlider("Tenure (Years)", loanTenureYears, 1, config.maxTenure, 1, "years", handleYearsChange)}
                  {renderSlider("Additional Months", loanTenureMonths, 0, 11, 1, "months", handleMonthsChange)}
                </>
              ) : (
                renderSlider("Tenure (Months)", totalTenureMonths, 1, config.maxTenure * 12, 1, "months", handleTotalMonthsChange)
              )}
            </div>

            {/* Advanced Options */}
            <div className="border-t pt-4">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-4"
              >
                <Settings className="w-4 h-4" />
                Advanced Options
                {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              {showAdvanced && (
                <div className="space-y-6 bg-gray-50 p-4 rounded-lg">
                  {/* Basic Advanced Options */}
                  <div className="space-y-4">
                    {renderSlider("Extra Payment per Year", extraPaymentPerYear, 0, 500000, 5000, "₹", setExtraPaymentPerYear)}
                    {renderSlider("Annual EMI Step-up", stepUpAmount, 0, 10000, 100, "₹", setStepUpAmount)}
                    
                    {timeSaved > 0 && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <p className="text-green-800 text-sm">
                          <strong>Time Saved:</strong> {Math.floor(timeSaved / 12)} years {timeSaved % 12} months
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Advanced Financial Tools */}
                  <div className="border-t pt-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Advanced Financial Tools</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      
                      {/* Early Closure Calculator */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">Early Closure Calculator</h5>
                          <button
                            onClick={() => setShowEarlyClosure(!showEarlyClosure)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            {showEarlyClosure ? 'Hide' : 'Show'}
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">Find optimal time to close loan early</p>
                        {showEarlyClosure && (
                          <div className="space-y-3">
                            {renderSlider("Close after (months)", earlyClosureMonth, 12, Math.max(loanTenureYears * 12, 60), 6, "months", setEarlyClosureMonth)}
                            <div className="bg-blue-50 p-3 rounded">
                              <p className="text-sm text-blue-800">
                                <strong>Savings:</strong> {formatINR(Math.max(0, totalInterest - (earlyClosureMonth * emi - loanAmount)))}
                              </p>
                              <p className="text-xs text-blue-600 mt-1">
                                Early closure charges: {config.prepaymentCharges}% of outstanding
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Currency Converter */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">Currency Converter</h5>
                          <button
                            onClick={() => setShowCurrencyConverter(!showCurrencyConverter)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            {showCurrencyConverter ? 'Hide' : 'Show'}
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">For NRI loans & foreign income</p>
                        {showCurrencyConverter && (
                          <div className="space-y-3">
                            <div className="flex gap-2">
                              <select
                                value={selectedCurrency}
                                onChange={(e) => setSelectedCurrency(e.target.value)}
                                className="border rounded px-2 py-1 text-sm"
                              >
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                                <option value="CAD">CAD</option>
                                <option value="AUD">AUD</option>
                              </select>
                              <input
                                type="number"
                                value={exchangeRate}
                                onChange={(e) => setExchangeRate(Number(e.target.value))}
                                className="border rounded px-2 py-1 text-sm w-20"
                                placeholder="Rate"
                              />
                            </div>
                            <div className="bg-green-50 p-3 rounded">
                              <p className="text-sm text-green-800">
                                <strong>EMI in {selectedCurrency}:</strong> {selectedCurrency} {(emi / exchangeRate).toFixed(2)}
                              </p>
                              <p className="text-xs text-green-600 mt-1">
                                Loan Amount: {selectedCurrency} {(loanAmount / exchangeRate).toFixed(2)}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Inflation Adjuster */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">Inflation Adjuster</h5>
                          <button
                            onClick={() => setShowInflationAdjuster(!showInflationAdjuster)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            {showInflationAdjuster ? 'Hide' : 'Show'}
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">EMI purchasing power over time</p>
                        {showInflationAdjuster && (
                          <div className="space-y-3">
                            {renderSlider("Inflation Rate", inflationRate, 2, 15, 0.5, "%", setInflationRate)}
                            <div className="bg-orange-50 p-3 rounded">
                              <p className="text-sm text-orange-800">
                                <strong>Real EMI (Year 10):</strong> {formatINR(emi / Math.pow(1 + inflationRate/100, 10))}
                              </p>
                              <p className="text-xs text-orange-600 mt-1">
                                Purchasing power equivalent in today's money
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Break-even Analysis */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">Break-even Analysis</h5>
                          <button
                            onClick={() => setShowBreakEvenAnalysis(!showBreakEvenAnalysis)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            {showBreakEvenAnalysis ? 'Hide' : 'Show'}
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">When refinancing makes sense</p>
                        {showBreakEvenAnalysis && (
                          <div className="space-y-3">
                            {renderSlider("New Interest Rate", refinanceRate, config.minRate, interestRate - 0.1, 0.1, "%", setRefinanceRate)}
                            {renderSlider("Refinancing Cost", refinancingCost, 10000, 200000, 5000, "₹", setRefinancingCost)}
                            <div className="bg-purple-50 p-3 rounded">
                              {(() => {
                                const newEmi = (loanAmount * (refinanceRate/1200) * Math.pow(1 + refinanceRate/1200, loanTenureYears * 12)) / (Math.pow(1 + refinanceRate/1200, loanTenureYears * 12) - 1);
                                const monthlySavings = emi - newEmi;
                                const breakEvenMonths = refinancingCost / monthlySavings;
                                return (
                                  <>
                                    <p className="text-sm text-purple-800">
                                      <strong>Monthly Savings:</strong> {formatINR(monthlySavings)}
                                    </p>
                                    <p className="text-xs text-purple-600 mt-1">
                                      Break-even: {breakEvenMonths > 0 ? `${Math.ceil(breakEvenMonths)} months` : 'Not beneficial'}
                                    </p>
                                  </>
                                );
                              })()}
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-black mb-4">Loan Composition</h3>
              <div className="h-64">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* EMI Details Card */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h2 className="text-lg font-semibold text-black mb-4">Your EMI</h2>
              <div className="text-3xl font-bold text-green-600 mb-2">{formatINR(emi)}</div>
              <p className="text-black text-sm mb-6">
                Per month for {tenureType === 'years' 
                  ? `${loanTenureYears} years ${loanTenureMonths > 0 ? `${loanTenureMonths} months` : ''}`
                  : `${totalTenureMonths} months`
                }
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-black">Principal</span>
                  <span className="text-black">{formatINR(loanAmount)}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-black">Interest</span>
                  <span className="text-black">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-black">Fees & Charges</span>
                  <span className="text-black">{formatINR(processingFee + otherCharges)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-semibold text-black">Total Cost</span>
                  <span className="font-bold text-green-600">{formatINR(totalCost)}</span>
                </div>
              </div>
            </div>

            {/* Fees and Charges Card */}
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <h3 className="text-lg font-semibold text-black mb-4">Fees & Charges</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-black text-sm">Processing Fee ({config.processingFeeRate}%)</label>
                    <input
                      type="number"
                      value={processingFee}
                      onChange={(e) => setProcessingFee(Number(e.target.value) || 0)}
                      className="w-20 text-xs border rounded px-2 py-1"
                    />
                  </div>
                  <p className="text-xs text-gray-600">Max: {formatINR(config.maxProcessingFee)}</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-black text-sm">Other Charges</label>
                    <input
                      type="number"
                      value={otherCharges}
                      onChange={(e) => setOtherCharges(Number(e.target.value) || 0)}
                      className="w-20 text-xs border rounded px-2 py-1"
                    />
                  </div>
                </div>
                
                {config.prepaymentCharges > 0 && (
                  <div className="pt-2 border-t border-orange-200">
                    <p className="text-xs text-gray-600">
                      Prepayment charges: {config.prepaymentCharges}% of outstanding amount
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Schedule Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-black mb-6">Payment Schedule Overview</h2>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="year" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                yAxisId="left" 
                orientation="left"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`}
              />
              <Tooltip 
                formatter={(value, name) => [formatINR(value), name]}
                labelStyle={{ color: '#000' }}
              />
              <Legend />
              <Bar 
                yAxisId="left" 
                dataKey="principal" 
                stackId="a" 
                fill="#0088FE" 
                name="Principal Payment"
                radius={[0, 0, 0, 0]}
              />
              <Bar 
                yAxisId="left" 
                dataKey="interest" 
                stackId="a" 
                fill="#00C49F" 
                name="Interest Payment"
                radius={[4, 4, 0, 0]}
              />
              <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="balance" 
                stroke="#1e40af" 
                strokeWidth={3}
                dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }}
                name="Outstanding Balance"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Amortization Schedule */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-black">Amortization Schedule</h2>
          <button
            onClick={() => setShowSchedule(!showSchedule)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {showSchedule ? "Hide Details" : "Show More Details"}
          </button>
        </div>
        {showSchedule && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase">Month</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase">EMI</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase">Principal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase">Interest</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase">Balance</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {amortizationSchedule.map((row, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm text-black">{row.month}</td>
                    <td className="px-6 py-4 text-sm text-black">{formatINR(row.emi)}</td>
                    <td className="px-6 py-4 text-sm text-black">{formatINR(row.principal)}</td>
                    <td className="px-6 py-4 text-sm text-black">{formatINR(row.interest)}</td>
                    <td className="px-6 py-4 text-sm text-black">{formatINR(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TabbedEmiCalculator() {
  const [activeTab, setActiveTab] = useState<string>('home');

  const currentConfig = loanConfigs[activeTab];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-12 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {currentConfig.loanType} EMI Calculator
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100">
              {currentConfig.description}
            </p>
          </div>
        </div>
      </header>

      <main className="relative -mt-8 z-10">
        {/* Loan Type Tabs */}
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-2">
            <div className="flex flex-wrap gap-2">
              {Object.entries(loanConfigs).map(([key, config]) => {
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-xl">{config.icon}</span>
                    <span>{config.loanType}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <GenericEmiCalculator
          loanType={currentConfig.loanType}
          defaultAmount={currentConfig.defaultAmount}
          defaultInterest={currentConfig.defaultInterest}
          defaultTenureYears={currentConfig.defaultTenureYears}
          config={currentConfig}
        />
      </main>
    </div>
  );
}