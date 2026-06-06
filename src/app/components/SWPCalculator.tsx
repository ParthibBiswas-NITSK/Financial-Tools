"use client";
import React, { useState, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, ComposedChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, Line } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

type SWPMonth = {
  month: number;
  openingBalance: number;
  returns: number;
  withdrawal: number;
  closingBalance: number;
};

function calculateSWP({ initialInvestment, monthlyWithdrawal, annualReturnRate }: { initialInvestment: number; monthlyWithdrawal: number; annualReturnRate: number; }) {
  let months = 0;
  let balance = initialInvestment;
  const monthlyRate = annualReturnRate / 12 / 100;
  let totalWithdrawn = 0;
  let totalReturns = 0;
  const breakdown: SWPMonth[] = [];

  while (balance > 0 && months < 1000) {
    const openingBalance = balance;
    const returns = balance * monthlyRate;
    balance += returns;
    totalReturns += returns;
    let withdrawal = monthlyWithdrawal;
    if (balance < monthlyWithdrawal) {
      withdrawal = balance;
      totalWithdrawn += balance;
      balance = 0;
      months++;
      breakdown.push({
        month: months,
        openingBalance,
        returns,
        withdrawal,
        closingBalance: 0,
      });
      break;
    }
    balance -= withdrawal;
    totalWithdrawn += withdrawal;
    months++;
    breakdown.push({
      month: months,
      openingBalance,
      returns,
      withdrawal,
      closingBalance: balance,
    });
  }

  return {
    months,
    years: Math.floor(months / 12),
    remainingMonths: months % 12,
    totalWithdrawn,
    totalReturns,
    finalBalance: balance,
    breakdown,
  };
}

export default function SWPCalculator() {
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(5000);
  const [annualReturnRate, setAnnualReturnRate] = useState(8);
  const [result, setResult] = useState<
    | {
        months: number;
        years: number;
        remainingMonths: number;
        totalWithdrawn: number;
        totalReturns: number;
        finalBalance: number;
        breakdown: SWPMonth[];
      }
    | null
  >(null);
  const [error, setError] = useState("");
  const csvRef = useRef<HTMLAnchorElement>(null);

  React.useEffect(() => {
    if (
      initialInvestment > 0 &&
      monthlyWithdrawal > 0 &&
      annualReturnRate >= 0 &&
      annualReturnRate <= 100 &&
      monthlyWithdrawal <= initialInvestment
    ) {
      setResult(
        calculateSWP({
          initialInvestment,
          monthlyWithdrawal,
          annualReturnRate,
        })
      );
      setError("");
    } else {
      setResult(null);
      if (initialInvestment <= 0) setError("Initial investment must be greater than 0.");
      else if (monthlyWithdrawal <= 0) setError("Monthly withdrawal must be greater than 0.");
      else if (annualReturnRate < 0 || annualReturnRate > 100) setError("Annual return rate must be between 0 and 100.");
      else if (monthlyWithdrawal > initialInvestment) setError("Monthly withdrawal cannot exceed initial investment.");
      else setError("");
    }
  }, [initialInvestment, monthlyWithdrawal, annualReturnRate]);

  const handleDownloadCSV = () => {
    if (!result) return;
    const header = "Month,Opening Balance,Returns,Withdrawal,Closing Balance\n";
    const rows = result.breakdown
      .map(
        (row) =>
          `${row.month},${row.openingBalance.toFixed(2)},${row.returns.toFixed(2)},${row.withdrawal.toFixed(2)},${row.closingBalance.toFixed(2)}`
      )
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "swp-breakdown.csv";
      csvRef.current.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  // Pie chart data for investment composition
  const pieData = result
    ? [
        { name: "Total Withdrawn", value: result.totalWithdrawn },
        { name: "Total Returns", value: result.totalReturns },
        { name: "Final Balance", value: result.finalBalance },
      ]
    : [];

  // Chart data for payment schedule
  const paymentChartData = result
    ? result.breakdown.map((row) => ({
        month: row.month,
        withdrawal: row.withdrawal,
        returns: row.returns,
        balance: row.closingBalance,
      }))
    : [];

  function renderSlider(
    label: string,
    value: number,
    min: number,
    max: number,
    step: number,
    unit: string,
    onChange: (v: number) => void
  ) {
    return (
      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <label className="font-medium text-gray-700">{label}</label>
          <span className="font-semibold text-blue-700">
            {unit}
            {value.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>
            {unit}
            {min.toLocaleString()}
          </span>
          <span>
            {unit}
            {max.toLocaleString()}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Systematic Withdrawal Plan (SWP) Calculator</h1>
          <p className="text-gray-600">Plan your regular withdrawals and understand how long your investment will last</p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Input Form and Pie Chart */}
        <div className="col-span-2">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Input Parameters</h2>
            {renderSlider("Initial Investment", initialInvestment, 10000, 10000000, 1000, "₹", (v) => setInitialInvestment(v))}
            {renderSlider("Monthly Withdrawal", monthlyWithdrawal, 100, initialInvestment, 100, "₹", (v) => setMonthlyWithdrawal(v))}
            {renderSlider("Expected Annual Return Rate", annualReturnRate, 0, 20, 0.1, "%", (v) => setAnnualReturnRate(v))}
            {error && <div className="text-red-600 font-medium mt-2">{error}</div>}
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Investment Composition</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        {/* Right: Summary Card */}
        <div className="col-span-1">
          {result && (
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Summary</h3>
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {result.months} months
                </div>
                <div className="text-sm text-gray-600">Investment Duration: <span className="font-medium">{result.years} years {result.remainingMonths} months</span></div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Withdrawn</span>
                  <span className="font-semibold text-gray-900">₹{result.totalWithdrawn.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Returns</span>
                  <span className="font-semibold text-gray-900">₹{result.totalReturns.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Final Balance</span>
                  <span className="font-semibold text-gray-900">₹{result.finalBalance.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Payment Schedule Overview */}
      {result && (
        <div className="max-w-6xl mx-auto mt-8">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Payment Schedule Overview</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={paymentChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value, name) => [`₹${Number(value).toLocaleString()}`, name]} labelStyle={{ color: '#000' }} />
                  <Legend />
                  <Bar dataKey="withdrawal" stackId="a" fill="#0088FE" name="Withdrawal" />
                  <Bar dataKey="returns" stackId="a" fill="#00C49F" name="Returns" />
                  <Line type="monotone" dataKey="balance" stroke="#1e40af" strokeWidth={3} dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }} name="Closing Balance" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          {/* Download CSV Button */}
          <div className="mb-6 flex items-center gap-4">
            <button onClick={handleDownloadCSV} className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all">Download Breakdown (CSV)</button>
            <a ref={csvRef} style={{ display: "none" }}>Download</a>
          </div>
          {/* Amortization Schedule Table */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-black">Amortization Schedule</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase">Month</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-black uppercase">Opening Balance</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-black uppercase">Returns</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-black uppercase">Withdrawal</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-black uppercase">Closing Balance</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {result.breakdown.map((row) => (
                    <tr key={row.month} className={row.closingBalance === 0 ? "bg-red-50" : ""}>
                      <td className="px-6 py-4 text-sm text-black">{row.month}</td>
                      <td className="px-6 py-4 text-sm text-right text-black">₹{row.openingBalance.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="px-6 py-4 text-sm text-right text-black">₹{row.returns.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="px-6 py-4 text-sm text-right text-black">₹{row.withdrawal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="px-6 py-4 text-sm text-right text-black">₹{row.closingBalance.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
