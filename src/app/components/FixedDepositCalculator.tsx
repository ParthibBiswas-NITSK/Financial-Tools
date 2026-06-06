"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";

const COLORS = ["#0088FE", "#00C49F"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

export default function FixedDepositCalculator() {
  const [principal, setPrincipal] = useState(5000);
  const [interestRate, setInterestRate] = useState(6.7);
  const [isSenior, setIsSenior] = useState(false);
  const [fdType, setFdType] = useState("Cumulative");
  const [startDate, setStartDate] = useState(() => format(new Date(), "yyyy-MM-dd"));
  const [years, setYears] = useState(1);
  const [months, setMonths] = useState(0);
  const [days, setDays] = useState(0);

  const [maturityAmount, setMaturityAmount] = useState(0);
  const [interestEarned, setInterestEarned] = useState(0);
  const [maturityDate, setMaturityDate] = useState("");
  const [chartData, setChartData] = useState<ChartData[]>([]);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    const totalYears = years + months / 12 + days / 365;
    const r = interestRate / 100;

    let amount = 0;
    let interest = 0;

    if (fdType === "Cumulative" || fdType === "Reinvestment (Cumulative)") {
      amount = principal * Math.pow(1 + r, totalYears);
    } else {
      interest = principal * r * totalYears;
      amount = principal + interest;
    }

    interest = amount - principal;

    setMaturityAmount(amount);
    setInterestEarned(interest);
    setChartData([
      { name: "Principal", value: principal },
      { name: "Interest", value: interest },
    ]);

    const start = new Date(startDate);
    const maturity = new Date(start);
    maturity.setFullYear(maturity.getFullYear() + years);
    maturity.setMonth(maturity.getMonth() + months);
    maturity.setDate(maturity.getDate() + days);

    setMaturityDate(format(maturity, "d MMMM yyyy"));
  }, [principal, interestRate, years, months, days, startDate, fdType]);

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
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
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
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
            Fixed Deposit Calculator
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-3xl mx-auto">
            Estimate your FD maturity value and interest earned easily.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              

              <div className="mb-6">
                <label className="block text-gray-900 font-medium mb-2">Type of Fixed Deposit:</label>
                <select
                  value={fdType}
                  onChange={(e) => setFdType(e.target.value)}
                  className="border rounded p-2 text-gray-900 w-full"
                >
                  <option value="Cumulative">Cumulative</option>
                  <option value="Reinvestment (Cumulative)">Reinvestment (Cumulative)</option>
                  <option value="Quarterly Payout">Quarterly Payout</option>
                  <option value="Monthly Payout">Monthly Payout</option>
                  <option value="Short Term Deposit">Short Term Deposit</option>
                </select>
              </div>

              {renderSlider("Amount of Fixed Deposit", principal, 1000, 10000000, 1000, "₹", setPrincipal)}

              {renderSlider("Interest Rate", interestRate, 1, 15, 0.1, "%", setInterestRate)}

              <div className="mb-6">
                <label className="block text-gray-900 font-medium mb-2">Date of Fixed Deposit:</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border rounded p-2 text-gray-900 w-full"
                />
              </div>

              {renderSlider("Tenure (Years)", years, 0, 10, 1, " years", setYears)}
              {renderSlider("Additional Months", months, 0, 11, 1, " months", setMonths)}
              {renderSlider("Additional Days", days, 0, 29, 1, " days", setDays)}

              {/* Pie Chart */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">FD Composition</h3>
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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Maturity Value</h2>
              <div className="text-3xl font-bold text-green-600 mb-2">{formatINR(maturityAmount)}</div>
              <p className="text-gray-700 text-sm mb-6">Maturity on {maturityDate}</p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Principal</span>
                  <span className="font-medium text-gray-900">{formatINR(principal)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900">Interest Earned</span>
                  <span className="font-medium text-gray-900">{formatINR(interestEarned)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Rate of Interest</span>
                  <span className="font-bold text-green-600">{interestRate}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>      
    </div>
  );
}
