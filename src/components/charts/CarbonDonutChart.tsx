import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface CarbonItem {
  name: string;
  value: number;
}

interface Props {
  data: CarbonItem[];
}

const COLORS = ["#00d4ff", "#0d9488", "#38bdf8", "#fbbf24"];

export function CarbonDonutChart({ data }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  if (!mounted) {
    return <div className="h-60 w-full animate-pulse rounded-2xl bg-surface-2/40" />;
  }

  return (
    <div className="relative h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(10, 25, 47, 0.9)",
              borderColor: "rgba(0, 212, 255, 0.3)",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "12px",
            }}
            formatter={(value: number) => [`${value} kg CO₂`, "Footprint"]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-bold text-foreground">{total}</span>
        <span className="text-xs text-muted-foreground">kg CO₂ Total</span>
      </div>
    </div>
  );
}
