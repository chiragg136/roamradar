import { Link } from "@tanstack/react-router";
import { Compass, TriangleAlert, Waves, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DemoBadge({ label = "DEMO DATA" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
      <span className="size-1.5 rounded-full bg-sand" />
      {label}
    </span>
  );
}

export function LiveTag({ text = "Updated 2 min ago" }: { text?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
      <span className="relative flex size-2">
        <span className="animate-radar absolute inline-flex size-full rounded-full bg-safe" />
        <span className="relative inline-flex size-2 rounded-full bg-safe" />
      </span>
      SIMULATED LIVE · {text}
    </span>
  );
}

export function LoadingState({ message = "RoamRadar is searching the coast..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <span className="relative flex size-14 items-center justify-center">
        <span className="animate-radar absolute inset-0 rounded-full border border-primary" />
        <Waves className="size-6 text-primary" aria-hidden />
      </span>
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass h-72 animate-pulse rounded-3xl" />
      ))}
    </div>
  );
}

export function EmptyState({
  title = "Nothing on the radar yet",
  message,
  actionLabel,
  actionTo,
}: {
  title?: string;
  message: string;
  actionLabel?: string;
  actionTo?: string;
}) {
  return (
    <div className="glass flex flex-col items-center gap-3 rounded-3xl px-6 py-16 text-center">
      <Compass className="size-8 text-primary" aria-hidden />
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      {actionLabel && actionTo && (
        <Button asChild variant="ocean" className="mt-2">
          <Link to={actionTo}>{actionLabel}</Link>
        </Button>
      )}
    </div>
  );
}

export function NotFoundState({
  title = "Coastal Horizon Not Found",
  message = "The telemetry data for this location is missing or unavailable.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="glass flex flex-col items-center gap-3 rounded-3xl px-6 py-16 text-center border border-cyan-500/20">
      <SearchX className="size-10 text-cyan-400" aria-hidden />
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      <Button asChild variant="ocean" className="mt-4 rounded-xl">
        <Link to="/explore">Explore Other Coasts</Link>
      </Button>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="glass flex flex-col items-center gap-3 rounded-3xl px-6 py-16 text-center">
      <TriangleAlert className="size-8 text-destructive" aria-hidden />
      <h3 className="font-display text-lg font-semibold">Signal lost</h3>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      {onRetry && (
        <Button variant="outline" className="mt-2" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
