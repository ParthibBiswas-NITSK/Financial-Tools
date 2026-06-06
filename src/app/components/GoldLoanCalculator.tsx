"use client";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";

const COLORS = ["#FFD700", "#FFA500"];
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
};

export default function GoldLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(100000);
  const [interestRate, setInterestRate] = useState<number>(12);
  const [loanTenureYears, setLoanTenureYears] = useState<number>(3);
  const [loanTenureMonths, setLoanTenureMonths] = useState<number>(0);
  const [goldValue, setGoldValue] = useState<number>(150000);

  const [emi, setEmi] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 1200;
    const tenureMonths = loanTenureYears * 12 + loanTenureMonths;

    const emiValue =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1);
    const totalPay = emiValue * tenureMonths;
    const interest = totalPay - principal;

    setEmi(emiValue);
    setTotalPayment(totalPay);
    setTotalInterest(interest);
    setChartData([
      { name: "Principal", value: principal },
      { name: "Interest", value: interest },
    ]);

    generateAmortizationSchedule(principal, monthlyRate, tenureMonths, emiValue);
  }, [loanAmount, interestRate, loanTenureYears, loanTenureMonths]);

  const generateAmortizationSchedule = (
    principal: number,
    monthlyRate: number,
    tenureMonths: number,
    emiValue: number
  ) => {
    let balance = principal;
    const schedule: AmortizationRow[] = [];

    for (let month = 1; month <= tenureMonths; month++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = emiValue - interestPayment;
      balance -= principalPayment;

      if (month === 1 || month === tenureMonths || month % 6 === 0) {
        schedule.push({
          month,
          principal: principalPayment,
          interest: interestPayment,
          balance: Math.max(balance, 0),
        });
      }
    }

    setAmortizationSchedule(schedule);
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
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-sm font-medium">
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
        <label className="text-gray-900 font-medium">{label}</label>
        <div className="flex items-center">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-24 border rounded p-1 text-sm text-gray-900"
          />
          <span className="ml-1 text-gray-900">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-300 rounded-lg accent-blue-600 cursor-pointer"
      />
      <div className="flex justify-between text-sm text-gray-700 mt-1">
        <span>{min.toLocaleString()}{unit}</span>
        <span>{max.toLocaleString()}{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
            Gold Loan EMI Calculator
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Calculate your gold loan EMI and understand the repayment structure with ease.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              {renderSlider("Loan Amount", loanAmount, 10000, 1000000, 1000, "₹", setLoanAmount)}
              {renderSlider("Interest Rate", interestRate, 8, 24, 0.1, "%", setInterestRate)}
              {renderSlider("Tenure (Years)", loanTenureYears, 0, 5, 1, "years", setLoanTenureYears)}
              {renderSlider("Additional Months", loanTenureMonths, 0, 11, 1, "months", setLoanTenureMonths)}
              {renderSlider("Gold Value", goldValue, 15000, 2000000, 1000, "₹", setGoldValue)}

              {/* Pie Chart */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Composition</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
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
                      <Legend
                        formatter={(value: string, entry: any) => (
                          <span className="text-gray-900 text-sm">
                            {value}: {formatINR(entry.payload.value)}
                          </span>
                        )}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Result Section */}
            <div className="p-4 md:p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your EMI</h2>
              <div className="text-3xl font-bold text-blue-600 mb-2">{formatINR(emi)}</div>
              <p className="text-gray-700 text-sm mb-6">
                Per month for {loanTenureYears} years {loanTenureMonths > 0 && `${loanTenureMonths} months`}
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Principal</span>
                  <span className="font-medium text-gray-900">{formatINR(loanAmount)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Interest</span>
                  <span className="font-medium text-gray-900">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Gold Value</span>
                  <span className="font-medium text-gray-900">{formatINR(goldValue)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Total Payment</span>
                  <span className="font-bold text-blue-600">{formatINR(totalPayment)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Amortization Schedule */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Amortization Schedule</h2>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="text-yellow-600 hover:text-yellow-800 text-sm font-medium"
            >
              {showSchedule ? "Hide Details" : "Show More Details"}
            </button>
          </div>
          {showSchedule && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Principal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {amortizationSchedule.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.month}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.principal)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.interest)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">What is a Gold Loan?</h2>
          <div className="prose prose-gray max-w-none text-gray-800">
            <p>
              A Gold Loan is a secured loan where you pledge your gold ornaments or coins as collateral to get a loan. The loan amount is typically 60-80% of the gold's market value.
            </p>
            <p>
              Gold loans are popular for their quick disbursal, minimal documentation, and competitive interest rates. They are ideal for short-term financial needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 