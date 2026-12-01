import type { Destination } from "@/types";

/** pollutionService — DEMO MODE. Future: CPCB / OpenAQ + water quality feeds. */
export const pollutionService = {
  isLive: () => false,
  getReadings(d: Destination) {
    const aqi = Math.max(18, Math.round((100 - d.pollutionScore) * 2.4 + 20));
    return {
      aqi,
      aqiLabel: aqi < 60 ? "Good" : aqi < 110 ? "Moderate" : "Poor",
      waterQuality: d.pollutionScore >= 88 ? "Excellent" : d.pollutionScore >= 76 ? "Acceptable" : "Degraded",
      plasticLoad: d.pollutionScore >= 88 ? "Low" : d.pollutionScore >= 76 ? "Medium" : "High",
      source: "demo" as const,
    };
  },
};
