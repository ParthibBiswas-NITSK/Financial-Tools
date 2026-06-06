import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const dummyData = [
  { date: "2023-01-01", FundA: 100, FundB: 98, Benchmark: 99 },
  { date: "2023-02-01", FundA: 102, FundB: 100, Benchmark: 101 },
  { date: "2023-03-01", FundA: 104, FundB: 103, Benchmark: 102 },
  { date: "2023-04-01", FundA: 106, FundB: 105, Benchmark: 104 },
];

const NAVChart = () => {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={dummyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="FundA" stroke="#8884d8" />
          <Line type="monotone" dataKey="FundB" stroke="#82ca9d" />
          <Line type="monotone" dataKey="Benchmark" stroke="#ff7300" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NAVChart;
