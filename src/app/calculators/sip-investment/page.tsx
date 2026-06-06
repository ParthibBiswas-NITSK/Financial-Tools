"use client";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";

const COLORS = ["#0088FE", "#00C49F"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

type SIPGrowthRow = {
  month: number;
  investedAmount: number;
  estimatedReturns: number;
  totalValue: number;
};

export default function SIPInvestmentCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(5000);
  const [expectedReturnRate, setExpectedReturnRate] = useState<number>(12);
  const [investmentTenureYears, setInvestmentTenureYears] = useState<number>(10);
  const [investmentTenureMonths, setInvestmentTenureMonths] = useState<number>(0);

  const [investedAmount, setInvestedAmount] = useState<number>(0);
  const [estimatedReturns, setEstimatedReturns] = useState<number>(0);
  const [totalValue, setTotalValue] = useState<number>(0);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [sipGrowthSchedule, setSipGrowthSchedule] = useState<SIPGrowthRow[]>([]);
  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    const p = monthlyInvestment;
    const annualRate = expectedReturnRate / 100;
    const monthlyRate = annualRate / 12;
    const totalMonths = investmentTenureYears * 12 + investmentTenureMonths;

    if (totalMonths === 0 || p === 0) {
      setInvestedAmount(0);
      setEstimatedReturns(0);
      setTotalValue(0);
      setChartData([
        { name: "Invested Amount", value: 0 },
        { name: "Estimated Returns", value: 0 },
      ]);
      setSipGrowthSchedule([]);
      return;
    }

    const futureValue = p * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    const totalInvested = p * totalMonths;
    const totalReturns = futureValue - totalInvested;

    setInvestedAmount(totalInvested);
    setEstimatedReturns(totalReturns);
    setTotalValue(futureValue);
    setChartData([
      { name: "Invested Amount", value: totalInvested },
      { name: "Estimated Returns", value: totalReturns },
    ]);

    generateSIPGrowthSchedule(p, monthlyRate, totalMonths);
  }, [monthlyInvestment, expectedReturnRate, investmentTenureYears, investmentTenureMonths]);

  const generateSIPGrowthSchedule = (
    monthlyInvestment: number,
    monthlyRate: number,
    totalMonths: number
  ): void => {
    const schedule: SIPGrowthRow[] = [];
    let currentTotalValue = 0;
    let currentInvested = 0;

    for (let month = 1; month <= totalMonths; month++) {
      currentTotalValue = currentTotalValue * (1 + monthlyRate) + monthlyInvestment;
      currentInvested += monthlyInvestment;

      schedule.push({
        month,
        investedAmount: currentInvested,
        estimatedReturns: currentTotalValue - currentInvested,
        totalValue: currentTotalValue,
      });
    }
    setSipGrowthSchedule(schedule);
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
            SIP Investment Calculator
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-3xl mx-auto">
            Plan your wealth creation with clear SIP growth estimates and insights.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              {renderSlider("Monthly Investment", monthlyInvestment, 500, 100000, 500, "₹", setMonthlyInvestment)}
              {renderSlider("Expected Return Rate", expectedReturnRate, 1, 25, 0.1, "%", setExpectedReturnRate)}
              {renderSlider("Tenure (Years)", investmentTenureYears, 0, 40, 1, "years", setInvestmentTenureYears)}
              {renderSlider("Additional Months", investmentTenureMonths, 0, 11, 1, "months", setInvestmentTenureMonths)}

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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Total Value</h2>
              <div className="text-3xl font-bold text-green-600 mb-2">{formatINR(totalValue)}</div>
              <p className="text-gray-700 text-sm mb-6">
                After {investmentTenureYears} years {investmentTenureMonths > 0 && `${investmentTenureMonths} months`}
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Invested Amount</span>
                  <span className="font-medium text-gray-900">{formatINR(investedAmount)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900">Estimated Returns</span>
                  <span className="font-medium text-gray-900">{formatINR(estimatedReturns)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SIP Growth Schedule */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">SIP Growth Schedule (Monthly)</h2>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invested Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estimated Returns</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Value</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sipGrowthSchedule.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.month}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.investedAmount)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.estimatedReturns)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.totalValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">What is SIP Investment?</h2>
          <div className="prose prose-gray max-w-none text-gray-800">
            <p>
              A Systematic Investment Plan (SIP) allows you to invest a fixed amount regularly into mutual funds,
              helping you build wealth over time through rupee cost averaging and compounding.
            </p>
            <p>
              SIPs encourage disciplined investing and are ideal for achieving long-term financial goals like retirement,
              children's education, or buying a house.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
