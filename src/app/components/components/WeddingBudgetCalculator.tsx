"use client";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";
import { ChevronDown, ChevronUp, Settings } from "lucide-react";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D", "#FFC658", "#8DD1E1", "#D084D0", "#FFAB00"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

const CATEGORIES = [
  "Venue",
  "Catering", 
  "Decor",
  "Photography",
  "Attire",
  "Jewelry",
  "Invitations",
  "Entertainment",
  "Gifts",
  "Miscellaneous",
];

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
  // Wedding parameters
  const [totalBudget, setTotalBudget] = useState(500000);
  const [numberOfGuests, setNumberOfGuests] = useState(100);
  const [breakdown, setBreakdown] = useState<{ [key: string]: number }>(
    CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {})
  );
  
  // Advanced options
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Calculation results
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [remainingBudget, setRemainingBudget] = useState(0);
  const [avgPerGuest, setAvgPerGuest] = useState(0);

  // Format currency for display
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Calculate totals and prepare chart data
  useEffect(() => {
    const total = Object.values(breakdown).reduce((a, b) => a + b, 0);
    const remaining = totalBudget - total;
    const avg = numberOfGuests > 0 ? total / numberOfGuests : 0;
    
    setTotalSpent(total);
    setRemainingBudget(remaining);
    setAvgPerGuest(avg);
    
    // Prepare chart data (only include categories with values > 0)
    setChartData(
      CATEGORIES.map((cat) => ({
        name: cat,
        value: breakdown[cat]
      })).filter(item => item.value > 0)
    );
  }, [breakdown, totalBudget, numberOfGuests]);

  const handleChange = (cat: string, value: number) => {
    setBreakdown((prev) => ({ ...prev, [cat]: Math.max(0, Math.min(value, totalBudget)) }));
  };

  // Custom label renderer for pie chart
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: PieLabelRenderProps) => {
    if (percent < 0.05) return null; // Don't show labels for slices < 5%
    
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // Reusable slider component
  const renderSlider = (
    label: string,
    value: number,
    min: number,
    max: number,
    step: number,
    unit: string,
    onChange: (val: number) => void,
    showInput?: boolean
  ) => (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <label className="text-gray-900 font-medium">{label}</label>
        {showInput ? (
          <div className="flex items-center">
            <input
              type="number"
              value={value}
              min={min}
              max={max}
              step={step}
              onChange={(e) => onChange(Number(e.target.value))}
              className="w-24 border rounded p-1 text-sm text-gray-900"
            />
            <span className="ml-1 text-gray-900">{unit}</span>
          </div>
        ) : (
          <span className="font-semibold text-gray-900">
            {value.toLocaleString()}{unit && ` ${unit}`}
          </span>
        )}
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

      {/* Header Section */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
           Wedding Budget Calculator
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Plan your dream wedding with comprehensive budget tracking and expense management tools.
          </p>
        </div>
      </header>

      {/* Main Calculator Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              
              {/* Budget and Guest Controls */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                  Basic Information
                </h3>
                {renderSlider(
                  "Total Budget",
                  totalBudget,
                  100000,
                  10000000,
                  10000,
                  "₹",
                  setTotalBudget,
                  true
                )}
                {renderSlider(
                  "Number of Guests",
                  numberOfGuests,
                  10,
                  2000,
                  10,
                  "",
                  setNumberOfGuests,
                  true
                )}
              </div>

              {/* Category Sections */}
              {SECTIONS.map((section) => (
                <div key={section.name} className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                    {section.name}
                  </h3>
                  {section.categories.map((cat) => (
                    <div key={cat}>
                      {renderSlider(
                        cat,
                        breakdown[cat],
                        0,
                        totalBudget,
                        1000,
                        "₹",
                        (val) => handleChange(cat, val),
                        true
                      )}
                    </div>
                  ))}
                </div>
              ))}

              {/* Chart Section */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Expense Distribution</h3>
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
                        formatter={(value, entry: any, index) => (
                          <span className="text-gray-900 text-sm">
                            {value}: {formatCurrency(entry.payload.value)}
                          </span>
                        )}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            {/* Results Section */}
            <div className="p-4 md:p-6 bg-gray-50 rounded-lg border border-gray-200">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Budget Summary</h2>
                <div className="text-3xl font-bold text-blue-600">{formatCurrency(totalSpent)}</div>
                <p className="text-gray-700 text-sm">Total expenses allocated</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Total Budget</span>
                  <span className="font-medium text-gray-900">{formatCurrency(totalBudget)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Total Spent</span>
                  <span className="font-medium text-gray-900">{formatCurrency(totalSpent)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Remaining Budget</span>
                  <span className={`font-medium ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(remainingBudget)}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Cost per Guest</span>
                  <span className="font-medium text-gray-900">{formatCurrency(avgPerGuest)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Budget Utilization</span>
                  <span className="font-bold text-blue-600">
                    {totalBudget > 0 ? ((totalSpent / totalBudget) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>

              {/* Budget Status Alert */}
              {remainingBudget < 0 && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm font-medium">
                    Over Budget!
                  </p>
                  <p className="text-red-600 text-xs mt-1">
                    Consider reducing some expenses or increasing your budget.
                  </p>
                </div>
              )}

              {remainingBudget > totalBudget * 0.5 && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm font-medium">
                    Great! You have room in your budget.
                  </p>
                  <p className="text-green-600 text-xs mt-1">
                    Consider allocating more to important categories.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Advanced Options */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-4"
          >
            <Settings className="w-4 h-4" />
            Advanced Options
            {showAdvanced ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {showAdvanced && (
            <div className="bg-gray-50 p-4 rounded-lg space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-800 mb-2">Budget Recommendations</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>• Venue & Catering: 50-60% of total budget</p>
                    <p>• Photography: 10-15% of total budget</p>
                    <p>• Attire & Jewelry: 15-20% of total budget</p>
                    <p>• Decor: 8-12% of total budget</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-800 mb-2">Cost Saving Tips</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>• Book venues during off-peak seasons</p>
                    <p>• Consider buffet instead of plated meals</p>
                    <p>• DIY invitations and small decor items</p>
                    <p>• Limit guest list to close family and friends</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Information Sections */}
        
      </div>
    </div>
  );
}