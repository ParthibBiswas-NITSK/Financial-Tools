"use client";

import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, PieLabelRenderProps } from "recharts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ComposedChart,
  Line,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F"];
const RADIAN = Math.PI / 180;

type ChartData = {
  name: string;
  value: number;
};

type AmortizationRow = {
  month: number;
  depreciation: number;
  interest: number;
  payment: number;
  remainingValue: number;
};

type YearlyData = {
  year: string;
  depreciation: number;
  interest: number;
  payment: number;
  remainingValue: number;
};

export default function CarLeaseCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState<number>(500000);
  const [leaseTerm, setLeaseTerm] = useState<number>(36);
  const [downPayment, setDownPayment] = useState<number>(50000);
  const [interestRate, setInterestRate] = useState<number>(5.0);
  const [residualValue, setResidualValue] = useState<number>(200000);

  const [monthlyLease, setMonthlyLease] = useState<number>(0);
  const [totalPayments, setTotalPayments] = useState<number>(0);
  const [totalDepreciation, setTotalDepreciation] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [amortizationSchedule, setAmortizationSchedule] = useState<AmortizationRow[]>([]);
  const [yearlyData, setYearlyData] = useState<YearlyData[]>([]);
  const [showSchedule, setShowSchedule] = useState<boolean>(true);

  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  useEffect(() => {
    const principal = vehiclePrice - downPayment;
    const depreciation = vehiclePrice - residualValue;
    const monthlyDepreciation = depreciation / leaseTerm;
    const monthlyInterest = (vehiclePrice + residualValue) * (interestRate / 100) / 12;
    const monthly = monthlyDepreciation + monthlyInterest;
    const totalPay = monthly * leaseTerm;
    const interest = monthlyInterest * leaseTerm;

    setMonthlyLease(monthly);
    setTotalPayments(totalPay);
    setTotalDepreciation(depreciation);
    setTotalInterest(interest);
    setChartData([
      { name: "Depreciation", value: depreciation },
      { name: "Interest", value: interest },
    ]);

    const { displaySchedule, yearlyBreakdown } = generateLeaseSchedule(
      depreciation,
      interest,
      leaseTerm,
      monthly,
      vehiclePrice
    );
    setAmortizationSchedule(displaySchedule);
    setYearlyData(yearlyBreakdown);
  }, [vehiclePrice, leaseTerm, downPayment, interestRate, residualValue]);

  const generateLeaseSchedule = (
    totalDepreciation: number,
    totalInterest: number,
    leaseTerm: number,
    monthlyPayment: number,
    vehiclePrice: number
  ) => {
    const monthlyDepreciation = totalDepreciation / leaseTerm;
    const monthlyInterest = totalInterest / leaseTerm;
    let remainingValue = vehiclePrice;
    
    const fullSchedule: AmortizationRow[] = [];
    const displaySchedule: AmortizationRow[] = [];
    const yearlyBreakdown: YearlyData[] = [];
    let yearlyDepreciation = 0;
    let yearlyInterest = 0;
    let yearlyPayments = 0;

    for (let month = 1; month <= leaseTerm; month++) {
      remainingValue -= monthlyDepreciation;
      
      yearlyDepreciation += monthlyDepreciation;
      yearlyInterest += monthlyInterest;
      yearlyPayments += monthlyPayment;

      // Record every month for full schedule
      fullSchedule.push({
        month,
        depreciation: monthlyDepreciation,
        interest: monthlyInterest,
        payment: monthlyPayment,
        remainingValue: Math.max(remainingValue, residualValue),
      });

      // Create display schedule (first month, last month, and every 6 months)
      if (month === 1 || month === leaseTerm || month % 6 === 0) {
        displaySchedule.push({
          month,
          depreciation: monthlyDepreciation,
          interest: monthlyInterest,
          payment: monthlyPayment,
          remainingValue: Math.max(remainingValue, residualValue),
        });
      }

      // Create yearly breakdown
      if (month % 12 === 0 || month === leaseTerm) {
        yearlyBreakdown.push({
          year: `Year ${Math.ceil(month / 12)}`,
          depreciation: yearlyDepreciation,
          interest: yearlyInterest,
          payment: yearlyPayments,
          remainingValue: Math.max(remainingValue, residualValue),
        });
        yearlyDepreciation = 0;
        yearlyInterest = 0;
        yearlyPayments = 0;
      }
    }

    return { fullSchedule, displaySchedule, yearlyBreakdown };
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: PieLabelRenderProps) => {
    const radius = (innerRadius ?? 0) + ((outerRadius ?? 0) - (innerRadius ?? 0)) * 0.5;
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
            Car Lease Calculator
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-3xl mx-auto">
            Plan your car lease with clear monthly payments and cost breakdown.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Input Section */}
            <div className="lg:col-span-2 p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
              {renderSlider("Vehicle Price", vehiclePrice, 200000, 5000000, 10000, "₹", setVehiclePrice)}
              {renderSlider("Lease Term", leaseTerm, 12, 60, 1, "months", setLeaseTerm)}
              {renderSlider("Down Payment", downPayment, 0, vehiclePrice * 0.5, 5000, "₹", setDownPayment)}
              {renderSlider("Interest Rate", interestRate, 1, 15, 0.1, "%", setInterestRate)}
              {renderSlider("Residual Value", residualValue, vehiclePrice * 0.2, vehiclePrice * 0.8, 5000, "₹", setResidualValue)}

              {/* Pie Chart */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Composition</h3>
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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Monthly Lease</h2>
              <div className="text-3xl font-bold text-green-600 mb-2">{formatINR(monthlyLease)}</div>
              <p className="text-gray-700 text-sm mb-6">
                Per month for {leaseTerm} months
              </p>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Vehicle Price</span>
                  <span className="font-medium text-gray-900">{formatINR(vehiclePrice)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Down Payment</span>
                  <span className="font-medium text-gray-900">{formatINR(downPayment)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Depreciation</span>
                  <span className="font-medium text-gray-900">{formatINR(totalDepreciation)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-900">Interest</span>
                  <span className="font-medium text-gray-900">{formatINR(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-900 font-semibold">Total Payments</span>
                  <span className="font-bold text-green-600">{formatINR(totalPayments)}</span>
                </div>
                <div className="flex justify-between py-3 border-t border-gray-200">
                  <span className="text-gray-900">Residual Value</span>
                  <span className="font-medium text-gray-900">{formatINR(residualValue)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Schedule Overview */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-black mb-6">Payment Schedule Overview</h2>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={yearlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="year" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  yAxisId="left" 
                  orientation="left"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`}
                />
                <Tooltip 
                  formatter={(value, name) => [formatINR(Number(value)), name]}
                  labelStyle={{ color: '#000' }}
                />
                <Legend />
                <Bar 
                  yAxisId="left" 
                  dataKey="depreciation" 
                  stackId="a" 
                  fill="#0088FE" 
                  name="Depreciation"
                  radius={[0, 0, 0, 0]}
                />
                <Bar 
                  yAxisId="left" 
                  dataKey="interest" 
                  stackId="a" 
                  fill="#00C49F" 
                  name="Interest Payment"
                  radius={[4, 4, 0, 0]}
                />
                <Line 
                  yAxisId="right" 
                  type="monotone" 
                  dataKey="remainingValue" 
                  stroke="#1e40af" 
                  strokeWidth={3}
                  dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }}
                  name="Vehicle Value"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Amortization Schedule */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Payment Schedule</h2>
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Depreciation</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle Value</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {amortizationSchedule.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.month}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.depreciation)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.interest)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{formatINR(row.payment)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatINR(row.remainingValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}