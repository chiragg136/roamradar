import { cn } from "@/lib/utils";

export function LogoMark({ className, pulse = true }: { className?: string; pulse?: boolean }) {
  return (
    <span className={cn("relative inline-flex size-9 items-center justify-center", className)}>
      {pulse && (
        <span
          aria-hidden
          className="animate-radar absolute inset-0 rounded-full border border-primary/60"
        />
      )}
      <svg viewBox="0 0 40 40" className="relative size-full" role="img" aria-label="RoamRadar logo">
        <defs>
          <linearGradient id="rr-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.14 210)" />
            <stop offset="100%" stopColor="oklch(0.85 0.13 195)" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" fill="none" stroke="url(#rr-grad)" strokeWidth="1.6" opacity="0.55" />
        <circle cx="20" cy="20" r="11" fill="none" stroke="url(#rr-grad)" strokeWidth="1.2" opacity="0.35" />
        <path
          d="M4 25c3.6 0 3.6-3.4 7.2-3.4S14.8 25 18.4 25s3.6-3.4 7.2-3.4S29.2 25 32.8 25"
          fill="none"
          stroke="url(#rr-grad)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M20 7c3.6 0 6.5 2.9 6.5 6.5 0 4.6-6.5 10.5-6.5 10.5s-6.5-5.9-6.5-10.5C13.5 9.9 16.4 7 20 7Z"
          fill="url(#rr-grad)"
        />
        <circle cx="20" cy="13.4" r="2.3" fill="oklch(0.19 0.045 250)" />
      </svg>
    </span>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-bold tracking-[0.18em] text-foreground">
            ROAMRADAR
          </span>
          <span className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
            AI Coastal Intelligence
          </span>
        </span>
      )}
    </span>
  );
}
