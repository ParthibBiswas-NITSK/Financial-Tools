"use client";

import React, { useState, useEffect, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const INCOME_OPTIONS = [
  "< 2.5 Lacs",
  "2.5 Lacs - 5 Lacs",
  "5 Lacs - 7 Lacs",
  "7 Lacs - 10 Lacs",
  "> 10 Lacs",
];
const GENDERS = ["Male", "Female", "other"];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];


export default function PensionCalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(10); // annual %
  const [currentCorpus, setCurrentCorpus] = useState(0);
  const [incomeRange, setIncomeRange] = useState(INCOME_OPTIONS[0]);
  const [dob, setDob] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState(GENDERS[0]);
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [nri, setNri] = useState("No");
  const [sbiEmployee, setSbiEmployee] = useState("No");
  const [state, setState] = useState("");
  const csvRef = useRef<HTMLAnchorElement>(null);

  // Calculate years to retirement
  const years = Math.max(retirementAge - currentAge, 0);
  // Convert annual return to monthly
  const monthlyRate = expectedReturn / 12 / 100;
  const months = years * 12;

  // Future value of current corpus
  const futureCorpus = currentCorpus * Math.pow(1 + monthlyRate, months);
  // Future value of monthly investments (ordinary annuity formula)
  const futureInvestments = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  // Total corpus at retirement
  const totalCorpus = futureCorpus + futureInvestments;

  // Pie chart data
  const pieData = [
    { name: "Current Corpus", value: currentCorpus },
    { name: "Future Investments", value: futureInvestments },
    { name: "Returns", value: Math.max(totalCorpus - currentCorpus - futureInvestments, 0) },
  ];

  // Growth chart data (yearly)
  const growthData = Array.from({ length: years + 1 }, (_, i) => {
    const corpus = currentCorpus * Math.pow(1 + monthlyRate, i * 12) +
      monthlyInvestment * ((Math.pow(1 + monthlyRate, i * 12) - 1) / monthlyRate) * (1 + monthlyRate);
    return {
      year: i,
      corpus,
    };
  });

  // Breakdown table data (yearly)
  const breakdown = Array.from({ length: years }, (_, i) => {
    const opening = currentCorpus * Math.pow(1 + monthlyRate, i * 12) +
      monthlyInvestment * ((Math.pow(1 + monthlyRate, i * 12) - 1) / monthlyRate) * (1 + monthlyRate);
    const closing = currentCorpus * Math.pow(1 + monthlyRate, (i + 1) * 12) +
      monthlyInvestment * ((Math.pow(1 + monthlyRate, (i + 1) * 12) - 1) / monthlyRate) * (1 + monthlyRate);
    return {
      year: i + 1,
      opening,
      invested: monthlyInvestment * 12,
      interest: closing - opening - monthlyInvestment * 12,
      closing,
    };
  });

  // Auto-calculate age from DOB
  useEffect(() => {
    if (dob) {
      const birth = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      setCurrentAge(age);
    }
  }, [dob]);

  // Download CSV
  const handleDownloadCSV = () => {
    const header = "Year,Opening Balance,Invested,Interest,Closing Balance\n";
    const rows = breakdown
      .map(
        (row) =>
          `${row.year},${row.opening.toFixed(2)},${row.invested.toFixed(2)},${row.interest.toFixed(2)},${row.closing.toFixed(2)}`
      )
      .join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "pension-breakdown.csv";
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
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Pension Calculator</h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Estimate your retirement corpus and see how your investments grow over time</p>
        </div>
      </header>
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Input Form and Pie Chart */}
          <div className="col-span-2 bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col justify-between min-h-[600px]">
            <h2 className="text-2xl font-bold text-black mb-6">Pension Calculator</h2>
            <div className="mb-4">
              <label className="block font-medium mb-1 text-black">Current Annual Income</label>
              <div className="flex flex-wrap gap-2">
                {INCOME_OPTIONS.map(opt => (
                  <label key={opt} className={`px-3 py-1 rounded border cursor-pointer text-black ${incomeRange === opt ? 'bg-blue-100 border-blue-400 font-semibold' : 'border-blue-200 bg-white'}`}>
                    <input type="radio" name="income" value={opt} checked={incomeRange === opt} onChange={() => setIncomeRange(opt)} className="mr-2" />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-medium mb-1 text-black">Date of Birth</label>
              <input type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              {dob && <div className="text-xs text-black mt-1">Your age is {currentAge} years</div>}
            </div>
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1 text-black">First Name</label>
                <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
              <div>
                <label className="block font-medium mb-1 text-black">Last Name</label>
                <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-medium mb-1 text-black">Gender</label>
              <div className="flex gap-4">
                {GENDERS.map(opt => (
                  <label key={opt} className="flex items-center gap-1 text-black">
                    <input type="radio" name="gender" value={opt} checked={gender === opt} onChange={() => setGender(opt)} />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1 text-black">Mobile Number</label>
                <input type="tel" value={mobile} onChange={e => setMobile(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
              <div>
                <label className="block font-medium mb-1 text-black">Email ID</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-medium mb-1 text-black">Are you NRI/PIO/OCI?</label>
              <div className="flex gap-4">
                {['Yes', 'No'].map(opt => (
                  <label key={opt} className="flex items-center gap-1 text-black">
                    <input type="radio" name="nri" value={opt} checked={nri === opt} onChange={() => setNri(opt)} />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-medium mb-1 text-black">Are you or your spouse working/retired from State Bank Group?</label>
              <div className="flex gap-4">
                {['Yes', 'No'].map(opt => (
                  <label key={opt} className="flex items-center gap-1 text-black">
                    <input type="radio" name="sbiEmployee" value={opt} checked={sbiEmployee === opt} onChange={() => setSbiEmployee(opt)} />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-medium mb-1 text-black">State</label>
              <input type="text" value={state} onChange={e => setState(e.target.value)} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
            </div>
            <hr className="my-6" />
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1 text-black">Current Retirement Corpus (₹)</label>
                <input type="number" value={currentCorpus} min={0} onChange={e => setCurrentCorpus(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
              <div>
                <label className="block font-medium mb-1 text-black">Monthly Investment (₹)</label>
                <input type="number" value={monthlyInvestment} min={0} onChange={e => setMonthlyInvestment(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
            </div>
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1 text-black">Retirement Age</label>
                <input type="number" value={retirementAge} min={currentAge+1} max={80} onChange={e => setRetirementAge(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
              <div>
                <label className="block font-medium mb-1 text-black">Expected Return (% p.a.)</label>
                <input type="number" value={expectedReturn} min={1} max={20} onChange={e => setExpectedReturn(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2 text-black" />
              </div>
            </div>
            {/* Pie Chart */}
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-2 text-black">Corpus Composition</h3>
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
            <div className="bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col gap-4 items-center justify-center min-h-[340px]">
              <h3 className="text-lg font-semibold text-black mb-2">Retirement Summary</h3>
              <div className="text-3xl font-bold text-green-600 mb-2">
                ₹{totalCorpus.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
              <div className="text-black text-sm mb-4">Estimated corpus at age <span className="font-semibold">{retirementAge}</span></div>
              <div className="w-full flex flex-col gap-2">
                <div className="flex justify-between text-base text-black">
                  <span>Current Corpus</span>
                  <span className="font-semibold">₹{currentCorpus.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base text-black">
                  <span>Future Investments</span>
                  <span className="font-semibold">₹{futureInvestments.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-base text-black">
                  <span>Returns</span>
                  <span className="font-semibold">₹{(totalCorpus - currentCorpus - futureInvestments).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Growth Chart and Breakdown below */}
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
                    <text x="10" y={164 - t * 120} fontSize="12" fill="#2563eb">₹{Math.round(currentCorpus + (totalCorpus - currentCorpus) * t).toLocaleString()}</text>
                  </g>
                ))}
                <text x="140" y="175" fontSize="12" fill="#2563eb">Year</text>
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  points={growthData.map((d, i) => `${40 + (i / (years || 1)) * 260},${160 - ((d.corpus - currentCorpus) / (totalCorpus - currentCorpus || 1)) * 120}`).join(" ")}
                />
                {years > 1 && [0, Math.floor(years / 2), years].map((idx, i) => (
                  <g key={i}>
                    <line x1={40 + (idx / (years)) * 260} y1={160} x2={40 + (idx / (years)) * 260} y2={165} stroke="#2563eb" />
                    <text x={35 + (idx / (years)) * 260} y={175} fontSize="12" fill="#2563eb">{idx}</text>
                  </g>
                ))}
                <text x="60" y="30" fontSize="14" fill="#2563eb">Growth Over Time</text>
              </svg>
            </div>
          </div>
          {/* Download CSV Button */}
          <div className="mb-6 flex items-center gap-4">
            <button onClick={handleDownloadCSV} className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all">Download Breakdown (CSV)</button>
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
                    <th className="p-2 text-right text-black">Invested</th>
                    <th className="p-2 text-right text-black">Interest</th>
                    <th className="p-2 text-right text-black">Closing Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.map((row) => (
                    <tr key={row.year}>
                      <td className="p-2 text-black">{row.year}</td>
                      <td className="p-2 text-right text-black">₹{row.opening.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="p-2 text-right text-black">₹{row.invested.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="p-2 text-right text-black">₹{row.interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="p-2 text-right text-black">₹{row.closing.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}