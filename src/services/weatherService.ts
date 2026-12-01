import type { Destination } from "@/types";

/** weatherService — DEMO MODE. Replace fetchConditions with a real weather API. */
export interface WeatherConditions {
  temperature: number;
  windSpeed: number;
  humidity: number;
  summary: string;
  uvIndex: number;
  source: "demo" | "live";
}

const SUMMARIES = ["Clear skies", "Light sea breeze", "Partly cloudy", "Hazy sunshine", "Scattered clouds"];

export const weatherService = {
  isLive: () => false,
  getConditions(d: Destination): WeatherConditions {
    const seed = d.latitude * 100;
    return {
      temperature: d.temperature,
      windSpeed: d.windSpeed,
      humidity: 58 + (Math.round(seed) % 28),
      summary: SUMMARIES[Math.round(seed) % SUMMARIES.length] ?? "Pleasant coastal breeze",
      uvIndex: 5 + (Math.round(seed) % 6),
      source: "demo",
    };
  },
  /** 7-day forecast trend used by the safety line chart. */
  getForecast(d: Destination) {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((day, i) => ({
      day,
      temp: Math.round(d.temperature + (((i * 7 + d.id.length) % 5) - 2)),
      wind: Math.max(5, Math.round(d.windSpeed + (((i * 11 + d.id.length * 3) % 9) - 4))),
    }));
  },
  /** 7-point trend. */
  getTrend(d: Destination) {
    return Array.from({ length: 7 }, (_, i) => ({
      day: `D${i + 1}`,
      weather: Math.max(40, Math.min(99, d.weatherScore + (((i * 37 + d.name.length) % 13) - 6))),
    }));
  },
};
