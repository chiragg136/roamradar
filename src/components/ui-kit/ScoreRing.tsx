import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const TONE: Record<string, string> = {
  safe: "var(--safe)",
  moderate: "var(--moderate)",
  caution: "var(--caution)",
  risk: "var(--risk)",
};

export function ScoreRing({
  score,
  value,
  size = 132,
  label = "Suitability",
  tone = "safe",
}: {
  score?: number;
  value?: number;
  size?: number | "sm" | "md" | "lg";
  label?: string;
  tone?: keyof typeof TONE;
}) {
  const numericVal = score ?? value ?? 85;

  let numericSize = 132;
  if (typeof size === "number") {
    numericSize = size;
  } else if (size === "sm") {
    numericSize = 48;
  } else if (size === "md") {
    numericSize = 84;
  } else if (size === "lg") {
    numericSize = 132;
  }

  const [p, setP] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setP(numericVal), 120);
    return () => clearTimeout(id);
  }, [numericVal]);

  const r = Math.max(1, numericSize / 2 - 6);
  const c = 2 * Math.PI * r;
  const stroke = TONE[tone] ?? TONE.safe;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: numericSize, height: numericSize }}
      role="img"
      aria-label={`${label}: ${numericVal} out of 100`}
    >
      <svg width={numericSize} height={numericSize} className="-rotate-90">
        <circle cx={numericSize / 2} cy={numericSize / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth="4" />
        <circle
          cx={numericSize / 2}
          cy={numericSize / 2}
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * p) / 100}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("font-display font-bold leading-none", numericSize >= 100 ? "text-2xl" : numericSize >= 60 ? "text-base" : "text-xs")}>
          {Math.round(p)}
        </span>
        {numericSize >= 100 && (
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">/ 100</span>
        )}
      </div>
    </div>
  );
}
