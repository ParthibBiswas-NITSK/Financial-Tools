"use client";

import React, { useState, useRef, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, ComposedChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, Line } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function InHandSalaryCalculator() {
  const [ctc, setCtc] = useState(600000);
  const [bonusPct, setBonusPct] = useState(15);
  const [profTax, setProfTax] = useState(200);
  const [employerPf, setEmployerPf] = useState(1800);
  const [employeePf, setEmployeePf] = useState(1800);
  const [addDed1, setAddDed1] = useState(0);
  const [addDed2, setAddDed2] = useState(0);
  const [basic, setBasic] = useState(0);
  const [hra, setHra] = useState(0);
  const [other, setOther] = useState(0);
  const [pf, setPf] = useState(0);
  const [gratuity, setGratuity] = useState(0);
  const [tax, setTax] = useState(0);
  // removed unused inHand state
  const [monthlyDeductions, setMonthlyDeductions] = useState(0);
  const [annualDeductions, setAnnualDeductions] = useState(0);
  const [takeHomeMonthly, setTakeHomeMonthly] = useState(0);
  const [takeHomeAnnual, setTakeHomeAnnual] = useState(0);
  const csvRef = useRef<HTMLAnchorElement>(null);

  // Calculation logic (auto-update)
  useEffect(() => {
    const basicSalary = ctc * 0.4;
    const hraVal = basicSalary * 0.5;
    const otherVal = ctc - (basicSalary + hraVal);
    const pfVal = basicSalary * 0.12;
    const gratuityVal = basicSalary * 0.0481;
    let taxVal = 0;
    if (ctc > 250000) taxVal += (Math.min(ctc, 500000) - 250000) * 0.05;
    if (ctc > 500000) taxVal += (Math.min(ctc, 1000000) - 500000) * 0.2;
    if (ctc > 1000000) taxVal += (ctc - 1000000) * 0.3;
    const bonus = (ctc * bonusPct) / 100;
    const annualProfTax = profTax * 12;
    const annualEmployerPf = employerPf * 12;
    const annualEmployeePf = employeePf * 12;
    const annualAddDed1 = addDed1 * 12;
    const annualAddDed2 = addDed2 * 12;
    const totalAnnualDeductions = annualProfTax + annualEmployerPf + annualEmployeePf + annualAddDed1 + annualAddDed2;
    const totalMonthlyDeductions = totalAnnualDeductions / 12;
    const takeHomeAnnualSalary = ctc - bonus - totalAnnualDeductions;
    const takeHomeMonthlySalary = takeHomeAnnualSalary / 12;
    setBasic(Math.round(basicSalary));
    setHra(Math.round(hraVal));
    setOther(Math.round(otherVal));
    setPf(Math.round(pfVal));
    setGratuity(Math.round(gratuityVal));
    setTax(Math.round(taxVal));
  // setInHand removed (not used)
    setMonthlyDeductions(Math.round(totalMonthlyDeductions));
    setAnnualDeductions(Math.round(totalAnnualDeductions));
    setTakeHomeMonthly(Math.round(takeHomeMonthlySalary));
    setTakeHomeAnnual(Math.round(takeHomeAnnualSalary));
  }, [ctc, bonusPct, profTax, employerPf, employeePf, addDed1, addDed2]);

  // Pie chart data
  const pieData = [
    { name: "Basic", value: basic },
    { name: "HRA", value: hra },
    { name: "Other", value: other },
    { name: "PF", value: pf },
    { name: "Gratuity", value: gratuity },
    { name: "Tax", value: tax },
  ];

  // Salary breakdown chart data
  const breakdownChartData = [
    { month: 1, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 2, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 3, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 4, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 5, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 6, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 7, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 8, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 9, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 10, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 11, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
    { month: 12, basic: basic/12, hra: hra/12, other: other/12, tax: tax/12, total: takeHomeMonthly },
  ];

  // Download CSV
  const handleDownloadCSV = () => {
    const header = "Component,Amount\n";
    const rows = pieData.map(row => `${row.name},${row.value}`).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "salary-breakdown.csv";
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
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">In-Hand Salary Calculator</h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto text-gray-800">Estimate your monthly and annual in-hand salary with a detailed breakdown</p>
        </div>
      </header>
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Input Form and Pie Chart */}
          <div className="col-span-2 bg-white rounded-xl shadow-lg p-8 border border-blue-100 flex flex-col justify-between min-h-[600px]">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">In-Hand Salary Calculator</h2>
            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-800">
              <div>
                <label className="block font-medium mb-1">Cost to Company (CTC)</label>
                <input type="number" value={ctc} onChange={e => setCtc(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
              </div>
              <div>
                <label className="block font-medium mb-1">Bonus Included in CTC (%)</label>
                <input type="number" value={bonusPct} onChange={e => setBonusPct(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} max={100} />
              </div>
              <div>
                <label className="block font-medium mb-1">Monthly Professional Tax</label>
                <input type="number" value={profTax} onChange={e => setProfTax(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
              </div>
              <div>
                <label className="block font-medium mb-1">Monthly Employer PF</label>
                <input type="number" value={employerPf} onChange={e => setEmployerPf(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
              </div>
              <div>
                <label className="block font-medium mb-1">Monthly Employee PF</label>
                <input type="number" value={employeePf} onChange={e => setEmployeePf(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
              </div>
              <div>
                <label className="block font-medium mb-1">Monthly Additional Deduction (Optional)</label>
                <input type="number" value={addDed1} onChange={e => setAddDed1(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
              </div>
              <div>
                <label className="block font-medium mb-1">Monthly Additional Deduction (Optional)</label>
                <input type="number" value={addDed2} onChange={e => setAddDed2(Number(e.target.value))} className="w-full border border-blue-200 rounded px-3 py-2" min={0} />
              </div>
            </div>
            {/* Pie Chart */}
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-2 text-gray-800">Salary Composition</h3>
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
              <h3 className="text-lg font-semibold text-blue-800 mb-2">In-Hand Summary</h3>
              <div className="text-3xl font-bold text-green-600 mb-2">
                ₹{takeHomeMonthly.toLocaleString()}
              </div>
              <div className="text-gray-700 text-sm mb-4">Take Home Monthly Salary</div>
              <div className="w-full flex flex-col gap-2 text-gray-800">
                <div className="flex justify-between text-base">
                  <span>Annual In-Hand</span>
                  <span className="font-semibold">₹{takeHomeAnnual.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>Monthly Deductions</span>
                  <span className="font-semibold">₹{monthlyDeductions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span>Annual Deductions</span>
                  <span className="font-semibold">₹{annualDeductions.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Analytics and Breakdown below */}
        <div className="max-w-6xl mx-auto mt-8">
          {/* Monthly Breakdown Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-black mb-6">Monthly Salary Breakdown</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={breakdownChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value, name) => [`₹${Number(value).toLocaleString()}`, name]} labelStyle={{ color: '#000' }} />
                  <Legend />
                  <Bar dataKey="basic" stackId="a" fill="#0088FE" name="Basic Salary" />
                  <Bar dataKey="hra" stackId="a" fill="#00C49F" name="HRA" />
                  <Bar dataKey="other" stackId="a" fill="#FFBB28" name="Other" />
                  <Line type="monotone" dataKey="total" stroke="#1e40af" strokeWidth={3} dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }} name="Take Home" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          {/* Download CSV Button */}
          <div className="mb-6 flex items-center gap-4">
            <button onClick={handleDownloadCSV} className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all">Download Breakdown (CSV)</button>
            <a ref={csvRef} style={{ display: "none" }}>Download</a>
          </div>
          {/* Breakdown Table */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-black mb-4">Salary Breakdown</h2>
            <div className="overflow-x-auto text-gray-800">
              <table className="min-w-full text-sm border border-blue-100 rounded-xl">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="p-2 text-left">Component</th>
                    <th className="p-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {pieData.map((row) => (
                    <tr key={row.name}>
                      <td className="p-2">{row.name}</td>
                      <td className="p-2 text-right">₹{row.value.toLocaleString()}</td>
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
