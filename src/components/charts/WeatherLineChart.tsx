import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: Array<{ day: string; temp: number; wind: number }>;
}

export function WeatherLineChart({ data }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-56 w-full animate-pulse rounded-2xl bg-surface-2/40" />;
  }

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
          <XAxis
            dataKey="day"
            tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            unit="°C"
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            unit=" km/h"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(10, 25, 47, 0.9)",
              borderColor: "rgba(0, 212, 255, 0.3)",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "12px",
            }}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="temp"
            name="Temperature (°C)"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ fill: "#f59e0b" }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="wind"
            name="Wind Speed (km/h)"
            stroke="#00d4ff"
            strokeWidth={2}
            dot={{ fill: "#00d4ff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
