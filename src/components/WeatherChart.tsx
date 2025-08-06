// src/components/WeatherChart.tsx

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface WeatherData {
  time: string;
  temp: number;
}

const WeatherChart: React.FC<{ data: WeatherData[] }> = ({ data }) => {
  return (
    <div className="mt-6 p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Hourly Temperature</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <YAxis unit="°C" />
          <Tooltip />
          <CartesianGrid strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#3b82f6"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;
