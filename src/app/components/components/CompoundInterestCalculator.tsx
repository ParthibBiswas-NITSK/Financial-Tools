"use client";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";

const COLORS = ["#06B6D4", "#0891B2"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

type YearlyRow = {
  year: number;
  principal: number;
  interest: number;
  balance: number;
};

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState<number>(100000);
  const [interestRate, setInterestRate] = useState<number>(8);
  const [timeYears, setTimeYears] = useState<number>(5);
  const [compoundingFrequency, setCompoundingFrequency] = useState<string>("Annually");

  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [finalAmount, setFinalAmount] = useState<number>(0);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [yearlySchedule, setYearlySchedule] = useState<YearlyRow[]>([]);
  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    const frequencyMap: { [key: string]: number } = {
      "Annually": 1,
      "Semi-annually": 2,
      "Quarterly": 4,
      "Monthly": 12,
      "Daily": 365,
    };

    const n = frequencyMap[compoundingFrequency];
    const r = interestRate / 100;
    
    // Compound Interest formula: A = P(1 + r/n)^(nt)
    const finalValue = principal * Math.pow(1 + r / n, n * timeYears);
    const interestEarned = finalValue - principal;

    setTotalInterest(interestEarned);
    setFinalAmount(finalValue);
    setChartData([
      { name: "Principal", value: principal },
      { name: "Interest Earned", value: interestEarned },
    ]);

    generateYearlySchedule(principal, r, n, timeYears);
  }, [principal, interestRate, timeYears, compoundingFrequency]);

  const generateYearlySchedule = (
    initialPrincipal: number,
    rate: number,
    frequency: number,
    years: number
  ) => {
    const schedule: YearlyRow[] = [];
    
    for (let year = 1; year <= years; year++) {
      const yearEndAmount = initialPrincipal * Math.pow(1 + rate / frequency, frequency * year);
      const yearStartAmount = year === 1 ? initialPrincipal : 
        initialPrincipal * Math.pow(1 + rate / frequency, frequency * (year - 1));
      const yearlyInterest = yearEndAmount - yearStartAmount;
      
      schedule.push({
        year,
        principal: yearStartAmount,
        interest: yearlyInterest,
        balance: yearEndAmount,
      });
    }
    
    setYearlySchedule(schedule);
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
        {`${((percent || 0) * 100).toFixed(1)}%`}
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
            Compound Interest Calculator
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            See how your money grows with compound interest over time.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              {renderSlider("Principal Amount", principal, 1000, 10000000, 1000, "₹", setPrincipal)}
              {renderSlider("Interest Rate", interestRate, 1, 20, 0.1, "%", setInterestRate)}
              {renderSlider("Time Period", timeYears, 1, 30, 1, "years", setTimeYears)}

              {/* Compounding Frequency */}
              <div className="mb-6">
                <label className="text-gray-900 font-medium mb-2 block">Compounding Frequency</label>
                <select
                  value={compoundingFrequency}
                  onChange={(e) => setCompoundingFrequency(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-900 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="Annually">Annually</option>
                  <option value="Semi-annually">Semi-annually</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Daily">Daily</option>
                </select>
              </div>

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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Final Amount</h2>
              <div className="text-3xl font-bold text-blue-600 mb-2">{formatINR(finalAmount)}</div>
              <p className="text-gray-700 text-sm mb-6">
                After {timeYears} years at {interestRate}% {compoundingFrequency.toLowerCase()}
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Principal</span>
                  <span className="font-medium text-gray-900">{formatINR(principal)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Interest Earned</span>
                  <span className="font-medium text-gray-900">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Final Amount</span>
                  <span className="font-bold text-blue-600">{formatINR(finalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Yearly Schedule */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Yearly Growth Schedule</h2>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="text-cyan-600 hover:text-cyan-800 text-sm font-medium"
            >
              {showSchedule ? "Hide Details" : "Show More Details"}
            </button>
          </div>
          {showSchedule && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Principal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {yearlySchedule.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.year}</td>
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
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">What is Compound Interest?</h2>
          <div className="prose prose-gray max-w-none text-gray-800">
            <p>
              Compound interest is the interest earned on both the principal amount and the accumulated interest from previous periods. It's often called "interest on interest."
            </p>
            <p>
              The more frequently interest is compounded (daily, monthly, quarterly), the faster your money grows. This calculator helps you understand the power of compound interest over time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 