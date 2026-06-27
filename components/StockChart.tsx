"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", price: 2800 },
  { name: "Tue", price: 2850 },
  { name: "Wed", price: 2875 },
  { name: "Thu", price: 2910 },
  { name: "Fri", price: 2940 },
];

export default function StockChart() {
  return (
    <div style={{ width: "100%", height: 220 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#22c55e"
            strokeWidth={4}
            dot={{ r: 5}}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}