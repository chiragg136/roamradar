import type { Destination, PreferenceKey, Weights } from "@/types";

export const DEFAULT_WEIGHTS: Weights = {
  safety: 0.25,
  weather: 0.15,
  crowd: 0.15,
  pollution: 0.1,
  budget: 0.1,
  eco: 0.15,
  season: 0.1,
};

export const WEIGHT_LABELS: Record<keyof Weights, string> = {
  safety: "Ocean Safety",
  weather: "Weather",
  crowd: "Crowd",
  pollution: "Pollution",
  budget: "Budget",
  eco: "Eco Score",
  season: "Seasonality",
};

/** Preference-driven weight profiles, normalised back to 1.0 total. */
export function weightsForPreferences(prefs: PreferenceKey[]): Weights {
  const w: Weights = { ...DEFAULT_WEIGHTS };
  if (prefs.includes("Safety")) w.safety = 0.4;
  if (prefs.includes("Eco-Friendly")) w.eco = 0.3;
  if (prefs.includes("Budget")) w.budget = 0.3;
  if (prefs.includes("Low Crowd")) w.crowd = 0.3;
  return normalise(w);
}

export function normalise(w: Weights): Weights {
  const total = Object.values(w).reduce((a, b) => a + b, 0) || 1;
  return Object.fromEntries(
    Object.entries(w).map(([k, v]) => [k, Number((v / total).toFixed(4))]),
  ) as unknown as Weights;
}

export function componentScores(d: Destination) {
  return {
    safety: d.safetyScore,
    weather: d.weatherScore,
    crowd: d.crowdScore,
    pollution: d.pollutionScore,
    budget: d.budgetScore,
    eco: d.ecoScore,
    season: d.seasonScore,
  } satisfies Record<keyof Weights, number>;
}

export function calculateSuitability(d: Destination, weights: Weights = DEFAULT_WEIGHTS) {
  const c = componentScores(d);
  const w = normalise(weights);
  const contributions = (Object.keys(c) as Array<keyof Weights>).map((k) => ({
    key: k,
    label: WEIGHT_LABELS[k],
    score: c[k],
    weight: w[k],
    contribution: Number((c[k] * w[k]).toFixed(2)),
  }));
  const total = Math.round(contributions.reduce((a, b) => a + b.contribution, 0));
  return { total, contributions, weights: w };
}

export function verdict(score: number) {
  if (score >= 90) return { label: "EXCELLENT CHOICE", tone: "safe" as const };
  if (score >= 78) return { label: "GOOD TO VISIT", tone: "safe" as const };
  if (score >= 65) return { label: "VISIT WITH CARE", tone: "moderate" as const };
  if (score >= 50) return { label: "NOT IDEAL TODAY", tone: "caution" as const };
  return { label: "AVOID FOR NOW", tone: "risk" as const };
}

export function statusOf(d: Destination): "safe" | "moderate" | "caution" | "risk" {
  const s = d.safetyScore;
  if (s >= 90) return "safe";
  if (s >= 82) return "moderate";
  if (s >= 74) return "caution";
  return "risk";
}
