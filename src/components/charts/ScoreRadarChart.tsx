import { useEffect, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { Destination, Weights } from "@/types";
import { calculateSuitability } from "@/services/scoring";

interface Props {
  destination: Destination;
  weights?: Weights;
}

export function ScoreRadarChart({ destination, weights }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { contributions } = calculateSuitability(destination, weights);

  const data = contributions.map((c) => ({
    subject: c.label,
    score: c.score,
    fullMark: 100,
  }));

  if (!mounted) {
    return <div className="h-64 w-full animate-pulse rounded-2xl bg-surface-2/40" />;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.15)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "rgba(255, 255, 255, 0.75)", fontSize: 11 }}
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(10, 25, 47, 0.9)",
              borderColor: "rgba(0, 212, 255, 0.3)",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "12px",
            }}
            formatter={(value: number) => [`${value} / 100`, "Score"]}
          />
          <Radar
            name={destination.name}
            dataKey="score"
            stroke="#00d4ff"
            fill="#00d4ff"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
