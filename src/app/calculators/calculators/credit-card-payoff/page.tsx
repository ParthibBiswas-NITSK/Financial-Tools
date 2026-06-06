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

type PayoffRow = {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
};

type BarData = {
  year: string;
  principal: number;
  interest: number;
  balance: number;
};

type CreditCardConfig = {
  cardType: string;
  defaultBalance: number;
  defaultInterest: number;
  defaultPayment: number;
  icon: string;
  description: string;
  annualFee: number;
  cashAdvanceFee: number;
  overlimitFee: number;
  maxBalance: number;
  minRate: number;
  maxRate: number;
  minPaymentPercent: number;
};

const cardConfigs: Record<string, CreditCardConfig> = {
  'premium': {
    cardType: 'Premium Card',
    defaultBalance: 200000,
    defaultInterest: 36.0,
    defaultPayment: 10000,
    icon: '💎',
    description: 'Calculate payoff for premium credit cards with high limits',
    annualFee: 5000,
    cashAdvanceFee: 2.5,
    overlimitFee: 500,
    maxBalance: 5000000,
    minRate: 12,
    maxRate: 48,
    minPaymentPercent: 5,
  },
  'standard': {
    cardType: 'Standard Card',
    defaultBalance: 100000,
    defaultInterest: 42.0,
    defaultPayment: 5000,
    icon: '💳',
    description: 'Plan your standard credit card debt repayment strategy',
    annualFee: 1000,
    cashAdvanceFee: 3.0,
    overlimitFee: 750,
    maxBalance: 2000000,
    minRate: 18,
    maxRate: 48,
    minPaymentPercent: 5,
  },
  'rewards': {
    cardType: 'Rewards Card',
    defaultBalance: 150000,
    defaultInterest: 39.0,
    defaultPayment: 7500,
    icon: '🎁',
    description: 'Optimize payments on your rewards credit card',
    annualFee: 2500,
    cashAdvanceFee: 2.5,
    overlimitFee: 600,
    maxBalance: 3000000,
    minRate: 15,
    maxRate: 45,
    minPaymentPercent: 5,
  },
  'business': {
    cardType: 'Business Card',
    defaultBalance: 300000,
    defaultInterest: 33.0,
    defaultPayment: 15000,
    icon: '🏢',
    description: 'Manage your business credit card debt efficiently',
    annualFee: 3000,
    cashAdvanceFee: 2.0,
    overlimitFee: 1000,
    maxBalance: 10000000,
    minRate: 12,
    maxRate: 42,
    minPaymentPercent: 3,
  }
};

function GenericPayoffCalculator({
  cardType,
  defaultBalance,
  defaultInterest,
  defaultPayment,
  config,
}: {
  cardType: string;
  defaultBalance: number;
  defaultInterest: number;
  defaultPayment: number;
  config: CreditCardConfig;
}) {
  const [cardBalance, setCardBalance] = useState<number>(Math.max(defaultBalance || 100000, 0));
  const [interestRate, setInterestRate] = useState<number>(Math.max(defaultInterest || 36.0, 0));
  const [monthlyPayment, setMonthlyPayment] = useState<number>(Math.max(defaultPayment || 5000, 0));
  
  // Advanced options
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [extraPaymentPerYear, setExtraPaymentPerYear] = useState<number>(0);
  const [paymentIncreasePercent, setPaymentIncreasePercent] = useState<number>(0);
  
  // New advanced features
  const [showBalanceTransfer, setShowBalanceTransfer] = useState<boolean>(false);
  const [showCurrencyConverter, setShowCurrencyConverter] = useState<boolean>(false);
  const [showInflationAdjuster, setShowInflationAdjuster] = useState<boolean>(false);
  const [showDebtConsolidation, setShowDebtConsolidation] = useState<boolean>(false);
  
  // Balance transfer settings
  const [transferRate, setTransferRate] = useState<number>(12.0);
  const [transferFee, setTransferFee] = useState<number>(3.0);
  
  // Currency converter settings
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');
  const [exchangeRate, setExchangeRate] = useState<number>(83.5);
  
  // Inflation adjuster settings
  const [inflationRate, setInflationRate] = useState<number>(6);
  
  // Debt consolidation settings
  const [consolidationRate, setConsolidationRate] = useState<number>(15.0);
  const [consolidationFee, setConsolidationFee] = useState<number>(25000);
  
  // Fees
  const [annualFee, setAnnualFee] = useState<number>(0);
  const [otherCharges, setOtherCharges] = useState<number>(0);

  // Reset values when card type changes
  useEffect(() => {
    setCardBalance(Math.max(defaultBalance || 100000, 0));
    setInterestRate(Math.max(defaultInterest || 36.0, 0));
    setMonthlyPayment(Math.max(defaultPayment || 5000, 0));
    setExtraPaymentPerYear(0);
    setPaymentIncreasePercent(0);
    
    setAnnualFee(config.annualFee);
    setOtherCharges(0);
  }, [defaultBalance, defaultInterest, defaultPayment, config]);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Memoized calculations
  const { payoffTime, totalPayment, totalInterest, chartData, payoffSchedule, barData, totalCost, interestSaved } = useMemo(() => {
    const balance = Math.max(cardBalance, 0);
    const monthlyRate = Math.max(interestRate, 0) / 1200;
    const payment = Math.max(monthlyPayment, 0);

    let payoffMonths = 0;
    let totalPay = 0;
    let interest = 0;
    let totalCostValue = 0;
    let savedInterest = 0;
    const emptyChartData: ChartData[] = [];
    const emptySchedule: PayoffRow[] = [];
    const emptyBarData: BarData[] = [];

    if (payment > 0 && monthlyRate > 0 && balance > 0) {
      // Calculate minimum payment (usually 2-5% of balance)
      const minPayment = Math.max(balance * (config.minPaymentPercent / 100), 500);
      
      if (payment <= balance * monthlyRate) {
        // Payment too low - will never pay off
        payoffMonths = 999;
        totalPay = 0;
        interest = 0;
      } else {
        // Calculate with extra payments and payment increases
        let currentBalance = balance;
        let totalPayments = 0;
        let totalInterestPaid = 0;
        let month = 0;
        let currentPayment = payment;
        
        // Calculate baseline payoff time (minimum payment only)
        let baselineBalance = balance;
        let baselineMonths = 0;
        let baselineInterest = 0;
        
        while (baselineBalance > 0 && baselineMonths < 600) {
          baselineMonths++;
          const baselineInterestPayment = baselineBalance * monthlyRate;
          const baselinePrincipalPayment = Math.max(minPayment - baselineInterestPayment, 0);
          
          if (baselinePrincipalPayment <= 0) {
            baselineMonths = 999;
            break;
          }
          
          baselineBalance = Math.max(baselineBalance - baselinePrincipalPayment, 0);
          baselineInterest += baselineInterestPayment;
        }
        
        while (currentBalance > 0 && month < 600) { // Safety limit
          month++;
          const interestPayment = currentBalance * monthlyRate;
          let principalPayment = currentPayment - interestPayment;
          
          // Add extra payment once per year
          if (extraPaymentPerYear > 0 && month % 12 === 0) {
            principalPayment += extraPaymentPerYear;
          }
          
          // Apply payment increase annually
          if (paymentIncreasePercent > 0 && month % 12 === 0 && month > 12) {
            currentPayment *= (1 + paymentIncreasePercent / 100);
            principalPayment = currentPayment - interestPayment;
          }
          
          if (principalPayment > currentBalance) {
            principalPayment = currentBalance;
            currentPayment = principalPayment + interestPayment;
          }
          
          currentBalance = Math.max(currentBalance - principalPayment, 0);
          totalPayments += currentPayment;
          totalInterestPaid += interestPayment;
          
          if (currentBalance <= 0) break;
        }
        
        payoffMonths = month;
        totalPay = totalPayments;
        interest = totalInterestPaid;
        savedInterest = Math.max(0, baselineInterest - interest);
        totalCostValue = balance + interest + annualFee + otherCharges;
      }
    }

    const chartData = [
      { name: "Principal", value: balance },
      { name: "Interest", value: interest },
      { name: "Fees & Charges", value: annualFee + otherCharges },
    ];

    // Generate payoff schedule
    const generatePayoffSchedule = () => {
      if (payment <= 0 || monthlyRate <= 0 || balance <= 0 || payment <= balance * monthlyRate) {
        return { schedule: emptySchedule, yearlyBar: emptyBarData };
      }

      let currentBalance = balance;
      const schedule: PayoffRow[] = [];
      const yearlyBar: BarData[] = [];

      let principalYear = 0;
      let interestYear = 0;
      let yearCount = 1;
      let currentPayment = payment;

      for (let month = 1; month <= 600 && currentBalance > 0; month++) {
        const interestPayment = currentBalance * monthlyRate;
        let principalPayment = currentPayment - interestPayment;
        let monthlyPay = currentPayment;
        
        // Add extra payment once per year
        if (extraPaymentPerYear > 0 && month % 12 === 0) {
          principalPayment += extraPaymentPerYear;
          monthlyPay += extraPaymentPerYear;
        }
        
        // Apply payment increase annually
        if (paymentIncreasePercent > 0 && month % 12 === 0 && month > 12) {
          currentPayment *= (1 + paymentIncreasePercent / 100);
          principalPayment = currentPayment - interestPayment;
          monthlyPay = currentPayment;
        }
        
        if (principalPayment > currentBalance) {
          principalPayment = currentBalance;
          monthlyPay = principalPayment + interestPayment;
        }
        
        currentBalance = Math.max(currentBalance - principalPayment, 0);

        // Add to schedule if it's first month, last month, or yearly
        if (month === 1 || currentBalance === 0 || month % 12 === 0) {
          schedule.push({
            month,
            payment: monthlyPay,
            principal: principalPayment,
            interest: interestPayment,
            balance: currentBalance,
          });
        }

        principalYear += principalPayment;
        interestYear += interestPayment;

        if (month % 12 === 0 || currentBalance === 0) {
          yearlyBar.push({
            year: `Year ${yearCount}`,
            principal: Math.round(principalYear),
            interest: Math.round(interestYear),
            balance: Math.round(currentBalance),
          });
          
          yearCount++;
          principalYear = 0;
          interestYear = 0;
          
          if (currentBalance === 0) break;
        }
      }

      return { schedule, yearlyBar };
    };

    const { schedule, yearlyBar } = generatePayoffSchedule();

    return {
      payoffTime: payoffMonths,
      totalPayment: totalPay,
      totalInterest: interest,
      totalCost: totalCostValue,
      interestSaved: savedInterest,
      chartData,
      payoffSchedule: schedule,
      barData: yearlyBar,
    };
  }, [cardBalance, interestRate, monthlyPayment, extraPaymentPerYear, paymentIncreasePercent, annualFee, otherCharges, config.minPaymentPercent]);

  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const handleBalanceChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, 0), config.maxBalance);
    setCardBalance(sanitizedValue);
  };

  const handleRateChange = (value: number): void => {
    const sanitizedValue = Math.min(Math.max(value, config.minRate), config.maxRate);
    setInterestRate(sanitizedValue);
  };

  const handlePaymentChange = (value: number): void => {
    const minPayment = cardBalance * (config.minPaymentPercent / 100);
    const sanitizedValue = Math.max(value, minPayment);
    setMonthlyPayment(sanitizedValue);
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
            {renderSlider("Card Balance", cardBalance, 5000, config.maxBalance, 5000, "₹", handleBalanceChange)}
            {renderSlider("Interest Rate (Annual)", interestRate, config.minRate, config.maxRate, 0.5, "%", handleRateChange)}
            {renderSlider("Monthly Payment", monthlyPayment, cardBalance * (config.minPaymentPercent / 100), 100000, 500, "₹", handlePaymentChange)}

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
                    {renderSlider("Extra Payment per Year", extraPaymentPerYear, 0, 200000, 5000, "₹", setExtraPaymentPerYear)}
                    {renderSlider("Annual Payment Increase", paymentIncreasePercent, 0, 20, 1, "%", setPaymentIncreasePercent)}
                    {renderSlider("Annual Fee", annualFee, 0, 20000, 500, "₹", setAnnualFee)}
                    {renderSlider("Other Charges", otherCharges, 0, 50000, 1000, "₹", setOtherCharges)}
                    
                    {interestSaved > 0 && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <p className="text-green-800 text-sm">
                          <strong>Interest Saved:</strong> {formatINR(interestSaved)}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Advanced Financial Tools */}
                  <div className="border-t pt-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Advanced Financial Tools</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      
                      {/* Balance Transfer Calculator */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">Balance Transfer</h5>
                          <button
                            onClick={() => setShowBalanceTransfer(!showBalanceTransfer)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            {showBalanceTransfer ? 'Hide' : 'Show'}
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">Compare with balance transfer option</p>
                        {showBalanceTransfer && (
                          <div className="space-y-3">
                            {renderSlider("Transfer Rate", transferRate, 6, 24, 0.5, "%", setTransferRate)}
                            {renderSlider("Transfer Fee", transferFee, 1, 5, 0.5, "%", setTransferFee)}
                            <div className="bg-blue-50 p-3 rounded">
                              {(() => {
                                const transferFeeAmount = cardBalance * (transferFee / 100);
                                const newBalance = cardBalance + transferFeeAmount;
                                const newMonthlyRate = transferRate / 1200;
                                const newPayoffMonths = newBalance > 0 && monthlyPayment > newBalance * newMonthlyRate 
                                  ? Math.ceil(Math.log(1 + (newBalance * newMonthlyRate) / monthlyPayment) / Math.log(1 + newMonthlyRate))
                                  : 999;
                                const newTotalInterest = (monthlyPayment * newPayoffMonths) - newBalance;
                                const currentTotalInterest = totalInterest;
                                const savings = currentTotalInterest - newTotalInterest - transferFeeAmount;
                                
                                return (
                                  <>
                                    <p className="text-sm text-blue-800">
                                      <strong>Potential Savings:</strong> {formatINR(Math.max(0, savings))}
                                    </p>
                                    <p className="text-xs text-blue-600 mt-1">
                                      Transfer Fee: {formatINR(transferFeeAmount)}
                                    </p>
                                  </>
                                );
                              })()}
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
                        <p className="text-sm text-gray-600 mb-3">For international cards & payments</p>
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
                                <strong>Payment in {selectedCurrency}:</strong> {selectedCurrency} {(monthlyPayment / exchangeRate).toFixed(2)}
                              </p>
                              <p className="text-xs text-green-600 mt-1">
                                Balance: {selectedCurrency} {(cardBalance / exchangeRate).toFixed(2)}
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
                        <p className="text-sm text-gray-600 mb-3">Payment purchasing power over time</p>
                        {showInflationAdjuster && (
                          <div className="space-y-3">
                            {renderSlider("Inflation Rate", inflationRate, 2, 15, 0.5, "%", setInflationRate)}
                            <div className="bg-orange-50 p-3 rounded">
                              <p className="text-sm text-orange-800">
                                <strong>Real Payment (Year 5):</strong> {formatINR(monthlyPayment / Math.pow(1 + inflationRate/100, 5))}
                              </p>
                              <p className="text-xs text-orange-600 mt-1">
                                Purchasing power equivalent in today's money
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Debt Consolidation */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">Debt Consolidation</h5>
                          <button
                            onClick={() => setShowDebtConsolidation(!showDebtConsolidation)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            {showDebtConsolidation ? 'Hide' : 'Show'}
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">Compare with personal loan option</p>
                        {showDebtConsolidation && (
                          <div className="space-y-3">
                            {renderSlider("Consolidation Rate", consolidationRate, 8, 24, 0.5, "%", setConsolidationRate)}
                            {renderSlider("Processing Fee", consolidationFee, 5000, 100000, 2500, "₹", setConsolidationFee)}
                            <div className="bg-purple-50 p-3 rounded">
                              {(() => {
                                const loanMonthlyRate = consolidationRate / 1200;
                                const loanTenure = 60; // 5 years
                                const loanEmi = cardBalance > 0 && loanMonthlyRate > 0 
                                  ? (cardBalance * loanMonthlyRate * Math.pow(1 + loanMonthlyRate, loanTenure)) / (Math.pow(1 + loanMonthlyRate, loanTenure) - 1)
                                  : 0;
                                const loanTotalInterest = (loanEmi * loanTenure) - cardBalance;
                                const currentTotalInterest = totalInterest;
                                const savings = currentTotalInterest - loanTotalInterest - consolidationFee;
                                
                                return (
                                  <>
                                    <p className="text-sm text-purple-800">
                                      <strong>Loan EMI:</strong> {formatINR(loanEmi)}
                                    </p>
                                    <p className="text-xs text-purple-600 mt-1">
                                      Total Savings: {savings > 0 ? formatINR(savings) : 'Not beneficial'}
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
              <h3 className="text-lg font-semibold text-black mb-4">Debt Composition</h3>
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
            {/* Payoff Details Card */}
            <div className="bg-gray-50 p-4 rounded-lg border">
              <h2 className="text-lg font-semibold text-black mb-4">Payoff Summary</h2>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {payoffTime < 999 ? `${Math.floor(payoffTime / 12)}y ${payoffTime % 12}m` : "Never"}
              </div>
              <p className="text-black text-sm mb-6">
                Time to pay off with {formatINR(monthlyPayment)}/month
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-black">Current Balance</span>
                  <span className="text-black">{formatINR(cardBalance)}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-black">Total Interest</span>
                  <span className="text-black">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-black">Total Cost</span>
                  <span className="text-black font-bold">{formatINR(totalCost)}</span>
                </div>
                {interestSaved > 0 && (
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-green-600">Interest Saved</span>
                    <span className="text-green-600 font-bold">{formatINR(interestSaved)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Card Info */}
            <div className="bg-blue-50 p-4 rounded-lg border">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{config.icon}</span>
                <div>
                  <h3 className="font-semibold text-black">{config.cardType}</h3>
                  <p className="text-sm text-gray-600">{config.description}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-black">Min Payment %:</span>
                  <span className="text-black">{config.minPaymentPercent}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">Rate Range:</span>
                  <span className="text-black">{config.minRate}% - {config.maxRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">Max Balance:</span>
                  <span className="text-black">{formatINR(config.maxBalance)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        {barData.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-black mb-4">Yearly Payment Breakdown</h3>
            <div className="h-80">
              <ResponsiveContainer>
                <ComposedChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    formatter={(value, name) => [formatINR(Number(value)), name]}
                    labelFormatter={(label) => `Year: ${label}`}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="principal" stackId="a" fill="#00C49F" name="Principal" />
                  <Bar yAxisId="left" dataKey="interest" stackId="a" fill="#0088FE" name="Interest" />
                  <Line yAxisId="right" type="monotone" dataKey="balance" stroke="#ff7300" strokeWidth={2} name="Remaining Balance" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Payment Schedule */}
        {payoffSchedule.length > 0 && (
          <div className="mt-8">
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-4"
            >
              Payment Schedule
              {showSchedule ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {showSchedule && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-black">Month</th>
                      <th className="border border-gray-300 px-4 py-2 text-black">Payment</th>
                      <th className="border border-gray-300 px-4 py-2 text-black">Principal</th>
                      <th className="border border-gray-300 px-4 py-2 text-black">Interest</th>
                      <th className="border border-gray-300 px-4 py-2 text-black">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payoffSchedule.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="border border-gray-300 px-4 py-2 text-black">{row.month}</td>
                        <td className="border border-gray-300 px-4 py-2 text-black">{formatINR(row.payment)}</td>
                        <td className="border border-gray-300 px-4 py-2 text-black">{formatINR(row.principal)}</td>
                        <td className="border border-gray-300 px-4 py-2 text-black">{formatINR(row.interest)}</td>
                        <td className="border border-gray-300 px-4 py-2 text-black">{formatINR(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CreditCardPayoffCalculator() {
  const [selectedCardType, setSelectedCardType] = useState<string>('standard');
  
  const config = cardConfigs[selectedCardType];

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
              Credit Card Payoff Calculator
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100">
                Plan your debt repayment strategy with advanced features including balance transfer comparison, 
            currency conversion, and inflation adjustment tools.
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        
        {/* Card Type Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Card Type</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(cardConfigs).map(([key, config]) => (
              <button
                key={key}
                onClick={() => setSelectedCardType(key)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedCardType === key
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-2">{config.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-1">{config.cardType}</h3>
                <p className="text-xs text-gray-600">{config.description}</p>
                <div className="mt-2 text-xs text-gray-500">
                  <div>Rate: {config.minRate}% - {config.maxRate}%</div>
                  <div>Min Payment: {config.minPaymentPercent}%</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Calculator Component */}
        <GenericPayoffCalculator
          cardType={config.cardType}
          defaultBalance={config.defaultBalance}
          defaultInterest={config.defaultInterest}
          defaultPayment={config.defaultPayment}
          config={config}
        />
        
        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2025 Credit Card Payoff Calculator - For educational purposes only</p>
        </div>
      </div>
    </div>
  );
}