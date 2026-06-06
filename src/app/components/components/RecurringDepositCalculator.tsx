"use client";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";

const COLORS = ["#10B981", "#059669"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

type DepositRow = {
  month: number;
  deposit: number;
  interest: number;
  balance: number;
};

export default function RecurringDepositCalculator() {
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(5000);
  const [interestRate, setInterestRate] = useState<number>(7.5);
  const [tenureYears, setTenureYears] = useState<number>(5);
  const [tenureMonths, setTenureMonths] = useState<number>(0);

  const [totalDeposit, setTotalDeposit] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [maturityAmount, setMaturityAmount] = useState<number>(0);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [depositSchedule, setDepositSchedule] = useState<DepositRow[]>([]);
  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    const tenureInMonths = tenureYears * 12 + tenureMonths;
    const totalDeposits = monthlyDeposit * tenureInMonths;
    const monthlyRate = interestRate / 1200;
    
    // RD formula: A = P * (1 + r)^n * ((1 + r)^n - 1) / r
    // where P = monthly deposit, r = monthly interest rate, n = total months
    const maturityValue = monthlyDeposit * 
      (Math.pow(1 + monthlyRate, tenureInMonths) - 1) / monthlyRate;
    
    const interestEarned = maturityValue - totalDeposits;

    setTotalDeposit(totalDeposits);
    setTotalInterest(interestEarned);
    setMaturityAmount(maturityValue);
    setChartData([
      { name: "Total Deposits", value: totalDeposits },
      { name: "Interest Earned", value: interestEarned },
    ]);

    generateDepositSchedule(monthlyDeposit, monthlyRate, tenureInMonths);
  }, [monthlyDeposit, interestRate, tenureYears, tenureMonths]);

  const generateDepositSchedule = (
    deposit: number,
    monthlyRate: number,
    tenureMonths: number
  ) => {
    let balance = 0;
    const schedule: DepositRow[] = [];

    for (let month = 1; month <= tenureMonths; month++) {
      balance += deposit;
      const interest = balance * monthlyRate;
      balance += interest;

      if (month === 1 || month === tenureMonths || month % 12 === 0) {
        schedule.push({
          month,
          deposit,
          interest,
          balance,
        });
      }
    }

    setDepositSchedule(schedule);
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: PieLabelRenderProps) => {
    const radius = (innerRadius || 0) + ((outerRadius || 0) - (innerRadius || 0)) * 0.5;
    const x = (cx || 0) + radius * Math.cos(-(midAngle || 0) * RADIAN);
    const y = (cy || 0) + radius * Math.sin(-(midAngle || 0) * RADIAN);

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
            Recurring Deposit Calculator
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Plan your savings with our RD calculator and see your money grow over time.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              {renderSlider("Monthly Deposit", monthlyDeposit, 100, 100000, 100, "₹", setMonthlyDeposit)}
              {renderSlider("Interest Rate", interestRate, 3, 12, 0.1, "%", setInterestRate)}
              {renderSlider("Tenure (Years)", tenureYears, 0, 10, 1, "years", setTenureYears)}
              {renderSlider("Additional Months", tenureMonths, 0, 11, 1, "months", setTenureMonths)}

              {/* Pie Chart */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Composition</h3>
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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Maturity Amount</h2>
              <div className="text-3xl font-bold text-blue-600 mb-2">{formatINR(maturityAmount)}</div>
              <p className="text-gray-700 text-sm mb-6">
                After {tenureYears} years {tenureMonths > 0 && `${tenureMonths} months`}
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Total Deposits</span>
                  <span className="font-medium text-gray-900">{formatINR(totalDeposit)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Interest Earned</span>
                  <span className="font-medium text-gray-900">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Maturity Amount</span>
                  <span className="font-bold text-blue-600">{formatINR(maturityAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deposit Schedule */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Deposit Schedule</h2>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deposit</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {depositSchedule.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.month}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.deposit)}</td>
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
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">What is a Recurring Deposit?</h2>
          <div className="prose prose-gray max-w-none text-gray-800">
            <p>
              A Recurring Deposit (RD) is a type of term deposit offered by banks that allows you to deposit a fixed amount every month for a predetermined period.
            </p>
            <p>
              RDs offer higher interest rates than regular savings accounts and help you build a disciplined savings habit. The interest is compounded quarterly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 