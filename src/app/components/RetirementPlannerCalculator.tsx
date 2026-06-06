"use client";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";

const COLORS = ["#F59E0B", "#D97706", "#92400E"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

type YearlyRow = {
  year: number;
  age: number;
  contribution: number;
  interest: number;
  balance: number;
};

export default function RetirementPlannerCalculator() {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(60);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(10000);
  const [currentSavings, setCurrentSavings] = useState<number>(500000);
  const [expectedReturn, setExpectedReturn] = useState<number>(8);
  const [monthlyExpenses, setMonthlyExpenses] = useState<number>(50000);
  const [inflationRate, setInflationRate] = useState<number>(6);

  const [totalContribution, setTotalContribution] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [retirementCorpus, setRetirementCorpus] = useState<number>(0);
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
    const yearsToRetirement = retirementAge - currentAge;
    const monthlyRate = expectedReturn / 1200;
    const totalMonths = yearsToRetirement * 12;
    
    // Calculate retirement corpus
    let balance = currentSavings;
    const schedule: YearlyRow[] = [];
    
    for (let year = 1; year <= yearsToRetirement; year++) {
      const yearlyContribution = monthlyContribution * 12;
      const yearlyInterest = balance * (expectedReturn / 100);
      balance += yearlyContribution + yearlyInterest;
      
      schedule.push({
        year,
        age: currentAge + year,
        contribution: yearlyContribution,
        interest: yearlyInterest,
        balance,
      });
    }
    
    const totalContributions = (monthlyContribution * totalMonths) + currentSavings;
    const totalInterestEarned = balance - totalContributions;

    setTotalContribution(totalContributions);
    setTotalInterest(totalInterestEarned);
    setRetirementCorpus(balance);
    setChartData([
      { name: "Total Contributions", value: totalContributions },
      { name: "Interest Earned", value: totalInterestEarned },
    ]);
    setYearlySchedule(schedule);
  }, [currentAge, retirementAge, monthlyContribution, currentSavings, expectedReturn]);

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
            Retirement Planner
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Plan your retirement with our comprehensive calculator and secure your financial future.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              {renderSlider("Current Age", currentAge, 18, 70, 1, "years", setCurrentAge)}
              {renderSlider("Retirement Age", retirementAge, 45, 80, 1, "years", setRetirementAge)}
              {renderSlider("Monthly Contribution", monthlyContribution, 1000, 100000, 1000, "₹", setMonthlyContribution)}
              {renderSlider("Current Savings", currentSavings, 0, 10000000, 10000, "₹", setCurrentSavings)}
              {renderSlider("Expected Return", expectedReturn, 4, 15, 0.5, "%", setExpectedReturn)}
              {renderSlider("Monthly Expenses", monthlyExpenses, 10000, 200000, 1000, "₹", setMonthlyExpenses)}
              {renderSlider("Inflation Rate", inflationRate, 2, 10, 0.5, "%", setInflationRate)}

              {/* Pie Chart */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Retirement Corpus Composition</h3>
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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Retirement Corpus</h2>
              <div className="text-3xl font-bold text-blue-600 mb-2">{formatINR(retirementCorpus)}</div>
              <p className="text-gray-700 text-sm mb-6">
                At age {retirementAge} ({retirementAge - currentAge} years from now)
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Total Contributions</span>
                  <span className="font-medium text-gray-900">{formatINR(totalContribution)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Interest Earned</span>
                  <span className="font-medium text-gray-900">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Retirement Corpus</span>
                  <span className="font-bold text-blue-600">{formatINR(retirementCorpus)}</span>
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
              className="text-amber-600 hover:text-amber-800 text-sm font-medium"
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Age</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contribution</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Balance</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {yearlySchedule.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.year}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.age}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.contribution)}</td>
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
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Why Plan for Retirement?</h2>
          <div className="prose prose-gray max-w-none text-gray-800">
            <p>
              Retirement planning is crucial to ensure financial independence in your golden years. With rising life expectancy and inflation, it's important to start early and save consistently.
            </p>
            <p>
              This calculator helps you understand how much you need to save monthly to achieve your retirement goals, taking into account your current savings, expected returns, and time horizon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 