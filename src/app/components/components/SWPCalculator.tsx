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
    <>
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-16 pb-10 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">SWP Calculator</h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Calculate how long your investment will last and total returns with regular withdrawals</p>
        </div>
        {/* Optional: Tab bar placeholder for future multi-loan navigation */}
        {/* <div className="flex justify-center mt-8">
          <div className="bg-white rounded-2xl shadow-lg flex overflow-x-auto">
            <button className="px-6 py-3 font-semibold text-white bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl shadow">SWP</button>
            <button className="px-6 py-3 font-semibold text-gray-700">SIP</button>
          </div>
        </div> */}
      </header>
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Input Form and Pie Chart */}
        <div className="col-span-2 bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col justify-between min-h-[600px]">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">SWP Calculator</h2>
          {renderSlider("Initial Investment", initialInvestment, 10000, 10000000, 1000, "₹", (v) => setInitialInvestment(v))}
          {renderSlider("Monthly Withdrawal", monthlyWithdrawal, 100, initialInvestment, 100, "₹", (v) => setMonthlyWithdrawal(v))}
          {renderSlider("Expected Annual Return Rate", annualReturnRate, 0, 20, 0.1, "%", (v) => setAnnualReturnRate(v))}
          {error && <div className="text-red-600 font-medium mt-2">{error}</div>}
          <div className="mt-8">
            <h3 className="font-bold text-lg mb-2 text-gray-800">Investment Composition</h3>
            <div className="w-full h-56">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        {/* Right: Summary Card */}
        <div className="col-span-1 flex flex-col gap-8">
          {result && (
            <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col gap-4 items-center justify-center min-h-[400px]">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">Your SWP Plan</h3>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {result.months} months
              </div>
              <div className="text-gray-700 text-sm mb-4">Your investment will last for <span className="font-semibold">{result.years} years {result.remainingMonths} months</span></div>
              <div className="w-full flex flex-col gap-2">
                <div className="flex justify-between text-baes text-gray-700">
                  <span>Total Withdrawn</span>
                  <span className="font-semibold text-gray-700">₹{result.totalWithdrawn.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base text-gray-700">
                  <span>Total Returns</span>
                  <span className="font-semibold text-gray-700">₹{result.totalReturns.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base text-gray-700">
                  <span>Final Balance</span>
                  <span className="font-semibold text-gray-700">₹{result.finalBalance.toLocaleString()}</span>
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
    </>
  );
}
