import { useEffect, useState } from "react";

function tone(v: number) {
  if (v >= 85) return "var(--safe)";
  if (v >= 70) return "var(--aqua)";
  if (v >= 55) return "var(--moderate)";
  return "var(--risk)";
}

export function ScoreBar({ label, value, hint }: { label: string; value: number; hint?: string }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setW(value), 100);
    return () => clearTimeout(id);
  }, [value]);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-display font-semibold tabular-nums">{value}</span>
      </div>
      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
        role="meter"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${w}%`,
            background: tone(value),
            transition: "width 1s cubic-bezier(.2,.8,.2,1)",
          }}
        />
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
