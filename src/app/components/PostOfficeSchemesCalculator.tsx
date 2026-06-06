"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
import React, { useState, useRef, useEffect } from "react";

type SchemeResult = {
  scheme: string;
  principal: number;
  rate: number;
  years: number;
  maturity: number;
};
const schemes = [
  { name: "Post Office Monthly Income Scheme", rate: 7.4, min: 1000, max: 900000 },
  { name: "Post Office Time Deposit (5 Years)", rate: 7.5, min: 1000, max: Infinity },
  { name: "Senior Citizen Savings Scheme", rate: 8.2, min: 1000, max: 3000000 },
  { name: "National Savings Certificate (NSC)", rate: 7.7, min: 100, max: Infinity },
  { name: "Kisan Vikas Patra", rate: 7.5, min: 1000, max: Infinity },
];

function calculateMaturity(principal: number, rate: number, years: number) {
  // Compound annually
  return principal * Math.pow(1 + rate / 100, years);
}

export default function PostOfficeSchemesCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [years, setYears] = useState(5);
  const [selectedScheme, setSelectedScheme] = useState(schemes[0].name);
  const [result, setResult] = useState<SchemeResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const scheme = schemes.find(s => s.name === selectedScheme);
    if (!scheme) {
      setResult(null);
      setError("Please select a valid scheme.");
      return;
    }
    if (principal < scheme.min || principal > scheme.max) {
      setResult(null);
      setError(`Principal must be between ₹${scheme.min.toLocaleString()} and ${scheme.max === Infinity ? 'No Limit' : '₹' + scheme.max.toLocaleString()}`);
      return;
    }
    if (years <= 0 || years > 20) {
      setResult(null);
      setError("Years must be between 1 and 20.");
      return;
    }
    const maturity = calculateMaturity(principal, scheme.rate, years);
    setResult({ scheme: scheme.name, principal, rate: scheme.rate, years, maturity });
    setError("");
  }, [principal, years, selectedScheme]);
  const csvRef = useRef<HTMLAnchorElement>(null);

  // Pie chart data: principal vs interest earned
  const pieData = result
    ? [
        { name: "Principal", value: result.principal },
        { name: "Interest Earned", value: Math.max(result.maturity - result.principal, 0) },
      ]
    : [];


  const handleDownloadCSV = () => {
    if (!result) return;
    const header = "Scheme,Principal,Rate (%),Years,Maturity\n";
    const row = `${result.scheme},${result.principal},${result.rate},${result.years},${result.maturity.toFixed(2)}`;
    const csv = header + row;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "post-office-scheme.csv";
      csvRef.current.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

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
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Post Office Schemes Calculator</h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Compare returns from popular post office investment schemes</p>
        </div>
      </header>

      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Input Form */}
          <div className="col-span-2 bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col justify-between min-h-[400px]">
            <h2 className="text-2xl font-bold text-black mb-6">Post Office Schemes</h2>
            <div className="space-y-4 mb-6">
              <div className="relative">
                <label className="block font-medium mb-1 text-black">Scheme</label>
                <select value={selectedScheme} onChange={e => setSelectedScheme(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 text-black">
                  {schemes.map(s => (
                    <option key={s.name} value={s.name}>{s.name} ({s.rate}%)</option>
                  ))}
                </select>
              </div>
              <div className="relative">
                <label className="block font-medium mb-1 text-black">Principal (₹)</label>
                <input type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 text-black" min={0} />
              </div>
              <div className="relative">
                <label className="block font-medium mb-1 text-black">Years</label>
                <input type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 text-black" min={1} max={20} />
              </div>
              {error && <div className="text-red-600 font-medium mt-2">{error}</div>}
            </div>
          </div>
          {/* Right: Summary Card */}
          <div className="col-span-1 flex flex-col gap-8">
            {result && (
              <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col gap-6 items-center justify-center min-h-[340px]">
                <h3 className="text-lg font-semibold text-black mb-2">Summary</h3>
                <div className="w-full flex flex-col gap-2 text-base mb-4">
                  <div className="flex justify-between text-black"><span>Scheme</span><span className="font-semibold">{result.scheme}</span></div>
                  <div className="flex justify-between text-black"><span>Principal</span><span className="font-semibold">₹{result.principal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-black"><span>Rate</span><span className="font-semibold">{result.rate}%</span></div>
                  <div className="flex justify-between text-black"><span>Years</span><span className="font-semibold">{result.years}</span></div>
                  <div className="flex justify-between text-black"><span>Maturity</span><span className="font-semibold">₹{result.maturity.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span></div>
                </div>
                {/* Pie Chart */}
                <div className="w-full flex items-center justify-center">
                  <div className="w-full h-48">
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                          outerRadius={70}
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
            )}
          </div>
        </div>
        {/* Chart and Breakdown below */}
        {result && (
          <div className="max-w-6xl mx-auto mt-8">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-xl font-semibold text-black mb-6">Growth Over Time</h2>
              <div className="h-80 flex items-center justify-center">
                <svg width="100%" height="180" viewBox="0 0 320 180" className="bg-white rounded shadow border border-blue-200">
                  <line x1="40" y1="20" x2="40" y2="160" stroke="#2563eb" strokeWidth="2" />
                  <line x1="40" y1="160" x2="300" y2="160" stroke="#2563eb" strokeWidth="2" />
                  {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
                    <g key={i}>
                      <line x1="40" y1={160 - t * 120} x2="300" y2={160 - t * 120} stroke="#e0e7ff" strokeDasharray="4 2" />
                      <text x="10" y={164 - t * 120} fontSize="12" fill="#2563eb">₹{Math.round(result.principal + (result.maturity - result.principal) * t).toLocaleString()}</text>
                    </g>
                  ))}
                  <text x="140" y="175" fontSize="12" fill="#2563eb">Year</text>
                  <polyline
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    points={Array.from({ length: result.years + 1 }, (_, i) => {
                      const amt = calculateMaturity(result.principal, result.rate, i);
                      return `${40 + (i / (result.years || 1)) * 260},${160 - ((amt - result.principal) / (result.maturity - result.principal || 1)) * 120}`;
                    }).join(" ")}
                  />
                  {result.years > 1 && [0, Math.floor(result.years / 2), result.years].map((idx, i) => (
                    <g key={i}>
                      <line x1={40 + (idx / (result.years)) * 260} y1={160} x2={40 + (idx / (result.years)) * 260} y2={165} stroke="#2563eb" />
                      <text x={35 + (idx / (result.years)) * 260} y={175} fontSize="12" fill="#2563eb">{idx}</text>
                    </g>
                  ))}
                  <text x="60" y="30" fontSize="14" fill="#2563eb">Growth Over Time</text>
                </svg>
              </div>
            </div>
            {/* Download CSV Button */}
            <div className="mb-6 flex items-center gap-4">
              <button onClick={handleDownloadCSV} className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all">Download Summary (CSV)</button>
              <a ref={csvRef} style={{ display: "none" }}>Download</a>
            </div>
            {/* Breakdown Table */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-black mb-4">Yearly Breakdown</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm border border-blue-100 rounded-xl">
                  <thead className="bg-blue-100">
                    <tr>
                      <th className="p-2 text-left text-black">Year</th>
                      <th className="p-2 text-right text-black">Opening Balance</th>
                      <th className="p-2 text-right text-black">Interest Earned</th>
                      <th className="p-2 text-right text-black">Closing Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: result.years }, (_, i) => {
                      const opening = calculateMaturity(result.principal, result.rate, i);
                      const closing = calculateMaturity(result.principal, result.rate, i + 1);
                      return (
                        <tr key={i}>
                          <td className="p-2 text-black">{i + 1}</td>
                          <td className="p-2 text-right text-black">₹{opening.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                          <td className="p-2 text-right text-black">₹{(closing - opening).toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                          <td className="p-2 text-right text-black">₹{closing.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                        </tr>
                      );
                    })}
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