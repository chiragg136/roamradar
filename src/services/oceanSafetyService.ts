import type { Destination, RiskLevel } from "@/types";

/** oceanSafetyService — DEMO MODE. Future: INCOIS ocean state forecast API. */
export interface OceanState {
  waveRisk: RiskLevel;
  waveHeightM: number;
  ripCurrentRisk: RiskLevel;
  lifeguardOnDuty: boolean;
  swimAdvice: string;
  source: "demo" | "live";
}

export interface OceanAlert {
  id: string;
  location: string;
  severity: "high" | "moderate";
  message: string;
}

export const oceanSafetyService = {
  isLive: () => false,
  getOceanState(d: Destination): OceanState {
    const wave = Number((0.4 + (100 - d.safetyScore) / 28).toFixed(1));
    const rip: RiskLevel = d.safetyScore >= 90 ? "Low" : d.safetyScore >= 80 ? "Medium" : "High";
    return {
      waveRisk: d.waveRisk,
      waveHeightM: wave,
      ripCurrentRisk: rip,
      lifeguardOnDuty: d.safetyScore >= 80,
      swimAdvice:
        d.safetyScore >= 90
          ? "Swimming is safe within flagged zones."
          : d.safetyScore >= 80
            ? "Swim only in patrolled areas and avoid the far shoreline."
            : "Entering the water is not advised at this time.",
      source: "demo",
    };
  },
  getAlerts(destinations: Destination[]): OceanAlert[] {
    return destinations
      .filter((d) => d.safetyScore < 84)
      .slice(0, 4)
      .map((d) => ({
        id: d.id,
        location: `${d.name}, ${d.state}`,
        severity: d.safetyScore < 76 ? ("high" as const) : ("moderate" as const),
        message:
          d.safetyScore < 76
            ? `High wave activity and strong rip currents detected near ${d.name}, ${d.state}.`
            : `Moderate wave activity detected near ${d.name}, ${d.state}.`,
      }));
  },
  getSafetyTrend(d: Destination) {
    return Array.from({ length: 7 }, (_, i) => ({
      day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
      safety: Math.max(45, Math.min(99, d.safetyScore + (((i * 29 + d.id.length * 7) % 15) - 7))),
    }));
  },
};
