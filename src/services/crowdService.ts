import type { Destination } from "@/types";

/** crowdService — DEMO MODE. Future: maps popular-times / telecom density data. */
export const crowdService = {
  isLive: () => false,
  /** Crowd density percentage (inverse of the crowd score). */
  density(d: Destination) {
    return Math.max(4, Math.min(98, 100 - d.crowdScore + 4));
  },
  label(d: Destination) {
    const v = crowdService.density(d);
    if (v >= 75) return "Very High";
    if (v >= 55) return "High";
    if (v >= 35) return "Medium";
    return "Low";
  },
  /** Hourly prediction curve for today. */
  predict(d: Destination) {
    const base = crowdService.density(d);
    const multipliers = [0.45, 0.72, 0.95, 0.85, 1.05, 0.6];
    return [6, 9, 12, 15, 18, 21].map((h, i) => ({
      hour: `${h}:00`,
      density: Math.max(5, Math.min(99, Math.round(base * (multipliers[i] ?? 1.0)))),
    }));
  },
};
