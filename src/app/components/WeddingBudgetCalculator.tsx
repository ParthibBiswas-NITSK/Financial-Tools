"use client";
import React, { useState, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, ComposedChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, Line } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d", "#ffc658", "#ff7300"];

// Common wedding budget percentage recommendations
const RECOMMENDED_PERCENTAGES: { [key: string]: number } = {
  "Venue": 0.30,          // 30% - Venue rental and setup
  "Catering": 0.25,       // 25% - Food and beverages
  "Decor": 0.10,         // 10% - Flowers, lighting, and decorations
  "Photography": 0.10,    // 10% - Photos and videos
  "Attire": 0.08,        // 8% - Wedding dress, suits, and accessories
  "Jewelry": 0.07,       // 7% - Rings and jewelry
  "Invitations": 0.03,    // 3% - Invitations and stationery
  "Entertainment": 0.03,  // 3% - Music and entertainment
  "Gifts": 0.02,         // 2% - Wedding party gifts
  "Miscellaneous": 0.02,  // 2% - Other expenses
};

const CATEGORIES = [
  "Venue", "Catering", "Decor", "Photography", "Attire", "Jewelry", "Invitations", "Entertainment", "Gifts", "Miscellaneous"
];

// Function to get recommended percentage for a category
const getRecommendedPercentage = (category: string): number => {
  return RECOMMENDED_PERCENTAGES[category] || 0;
};

const SECTIONS = [
  {
    name: "Bride & Groom",
    categories: ["Attire", "Jewelry", "Gifts", "Miscellaneous"],
  },
  {
    name: "Subcontractors",
    categories: ["Photography", "Invitations", "Entertainment", "Decor"],
  },
  {
    name: "Venue, Food & Drinks",
    categories: ["Venue", "Catering"],
  },
];

export default function WeddingBudgetCalculator() {
  const [budget, setBudget] = useState(500000);
  const [guests, setGuests] = useState(100);
  const [breakdown, setBreakdown] = useState<{ [key: string]: number }>(CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {}));
  const [remaining, setRemaining] = useState(budget);

  const handleChange = (cat: string, value: number) => {
    const newBreakdown = { ...breakdown, [cat]: value };
    setBreakdown(newBreakdown);
    const total = Object.values(newBreakdown).reduce((a, b) => a + b, 0);
    setRemaining(budget - total);
  };

  const totalSpent = Object.values(breakdown).reduce((a, b) => a + b, 0);
  const avgPerGuest = guests > 0 ? totalSpent / guests : 0;
  const csvRef = useRef<HTMLAnchorElement>(null);

  // Pie chart data
  const pieData = CATEGORIES.map(cat => ({
    name: cat,
    value: breakdown[cat] || 0
  })).filter(item => item.value > 0);

  // Chart data for budget breakdown
  const chartData = SECTIONS.map(section => {
    const data: { [key: string]: string | number } = {
      name: section.name,
      total: section.categories.reduce((sum, cat) => sum + (breakdown[cat] || 0), 0)
    };
    section.categories.forEach(cat => {
      data[cat] = breakdown[cat] || 0;
    });
    return data;
  });

  const handleDownloadCSV = () => {
    const header = "Category,Budget Allocation\n";
    const rows = CATEGORIES.map(cat => `${cat},${breakdown[cat]}`).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    if (csvRef.current) {
      csvRef.current.href = url;
      csvRef.current.download = "wedding-budget-breakdown.csv";
      csvRef.current.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-16 pb-10 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Wedding Budget Calculator</h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto">Plan your perfect wedding with our comprehensive budget planner</p>
        </div>
      </header>
      <div className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left: Input Form and Pie Chart */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Budget Settings</h2>
              {renderSlider("Total Wedding Budget", budget, 100000, 10000000, 10000, "₹", (v) => { setBudget(v); setRemaining(v - totalSpent); })}
              {renderSlider("Number of Guests", guests, 50, 1000, 10, "", (v) => setGuests(v))}
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Budget Distribution</h3>
              {pieData.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[300px] bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                  <p className="text-gray-500 mb-2">No budget allocations yet</p>
                  <p className="text-sm text-gray-400">Start by entering amounts in the categories below</p>
                </div>
              ) : (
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
              )}
            </div>
          <div className="bg-white rounded-lg shadow p-6">
            {SECTIONS.map(section => (
              <div key={section.name} className="mb-8 last:mb-0">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{section.name}</h3>
                  <div className="text-blue-600 font-medium">
                    Total: ₹{section.categories.reduce((sum, cat) => sum + (breakdown[cat] || 0), 0).toLocaleString()}
                  </div>
                </div>
                <div className="space-y-4">
                  {section.categories.map(cat => (
                    <div key={cat} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
                      <div>
                        <label className="text-gray-700 font-medium">{cat}</label>
                        <div className="text-sm text-gray-500 mt-1">
                          Suggested: {(getRecommendedPercentage(cat) * 100).toFixed(0)}% (₹{(budget * getRecommendedPercentage(cat)).toLocaleString()})
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">₹</span>
                          <input
                            type="number"
                            value={breakdown[cat]}
                            onChange={e => handleChange(cat, Number(e.target.value))}
                            className="w-32 bg-white border border-gray-200 rounded px-3 py-1.5 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                            min={0}
                            max={budget}
                          />
                        </div>
                        <div className="text-xs text-gray-500">
                          {budget > 0 ? ((breakdown[cat] / budget) * 100).toFixed(1) : "0"}% of budget
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          </div>
          {/* Right: Summary Card */}
          <div className="col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Summary</h3>
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  ₹{remaining.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Remaining Budget</div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Budget</span>
                  <span className="font-semibold text-gray-900">₹{budget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Allocated</span>
                  <span className="font-semibold text-gray-900">₹{totalSpent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Per Guest Cost</span>
                  <span className="font-semibold text-gray-900">₹{avgPerGuest.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Budget Breakdown Chart */}
        <div className="max-w-7xl mx-auto mt-8 px-4">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Budget Breakdown by Section</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value, name) => [`₹${Number(value).toLocaleString()}`, name]} />
                  <Legend />
                  {SECTIONS.map(section => 
                    section.categories.map((cat, index) => (
                      <Bar key={cat} dataKey={cat} stackId="a" fill={COLORS[index % COLORS.length]} name={cat} />
                    ))
                  )}
                  <Line type="monotone" dataKey="total" stroke="#1e40af" strokeWidth={3} dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }} name="Section Total" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Download CSV Button */}
          <div className="mb-6">
            <button
              onClick={handleDownloadCSV}
              className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-4 py-2 rounded-md font-semibold shadow hover:from-teal-600 hover:to-blue-700 transition-all flex items-center gap-2"
            >
              <span>Download Budget Breakdown (CSV)</span>
            </button>
            <a ref={csvRef} style={{ display: "none" }}>Download</a>
          </div>

          {/* Budget Allocation Table */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Detailed Budget Allocation</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Section</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Allocation</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">% of Budget</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {SECTIONS.map(section => (
                    <React.Fragment key={section.name}>
                      {section.categories.map((cat, index) => (
                        <tr key={cat} className={index === 0 ? "bg-gray-50" : ""}>
                          {index === 0 && (
                            <td className="px-6 py-4 text-sm text-black font-semibold" rowSpan={section.categories.length}>
                              {section.name}
                            </td>
                          )}
                          <td className="px-6 py-4 text-sm text-black">{cat}</td>
                          <td className="px-6 py-4 text-sm text-right text-black">₹{breakdown[cat].toLocaleString()}</td>
                          <td className="px-6 py-4 text-sm text-right text-black">
                            {budget > 0 ? ((breakdown[cat] / budget) * 100).toFixed(1) : "0"}%
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-blue-50">
                        <td colSpan={2} className="px-6 py-2 text-sm text-black font-semibold">Section Total</td>
                        <td className="px-6 py-2 text-sm text-right text-black font-semibold">
                          ₹{section.categories.reduce((sum, cat) => sum + (breakdown[cat] || 0), 0).toLocaleString()}
                        </td>
                        <td className="px-6 py-2 text-sm text-right text-black font-semibold">
                          {budget > 0 ? ((section.categories.reduce((sum, cat) => sum + (breakdown[cat] || 0), 0) / budget) * 100).toFixed(1) : "0"}%
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
