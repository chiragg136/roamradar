import type { Destination, HiddenGem } from "@/types";

export const LEVEL_TITLES: Record<number, string> = {
  1: "New Explorer",
  2: "Shoreline Voyager",
  3: "Coastal Trekker",
  5: "Coastal Explorer",
  8: "Marine Guardian",
  10: "Hidden Gem Hunter",
  12: "Explorer III",
  15: "Ocean Ambassador",
  20: "Coastal Guardian",
  25: "Master Voyager",
  30: "RoamRadar Legend",
};

export function getLevelTitle(level: number): string {
  const keys = Object.keys(LEVEL_TITLES)
    .map(Number)
    .sort((a, b) => b - a);
  for (const k of keys) {
    if (level >= k) return LEVEL_TITLES[k] ?? "New Explorer";
  }
  return "New Explorer";
}

export function xpForLevel(level: number): number {
  return level * 300 + Math.pow(level, 1.5) * 50;
}

export interface DynamicRewardResult {
  xp: number;
  points: number;
  impactScoreBonus: number;
  decayNotice?: string | undefined;
  breakdown: {
    base: number;
    hiddennessMultiplier: number;
    crowdBalanceMultiplier: number;
    sustainabilityMultiplier: number;
    decayFactor: number;
  };
}

export const gamificationService = {
  /**
   * Dynamic Reward Engine:
   * Reward = Base * Hiddenness * Sustainability * CrowdBalance * LocalImpact * PressureDecay
   */
  calculateDynamicReward(
    d: Destination | HiddenGem,
    isCrowdRedistribution = false
  ): DynamicRewardResult {
    const base = 100;
    const crowdScore = "crowdScore" in d ? d.crowdScore : 100 - (d.popularity ?? 20);
    const ecoScore = d.ecoScore;
    const isHidden = "isHidden" in d ? d.isHidden : d.tourismPressure < 35;
    const pressure = "tourismPressure" in d ? d.tourismPressure : 100 - crowdScore;

    // 1. Hiddenness Multiplier (1.0 - 2.5)
    const hiddennessMultiplier = isHidden ? 2.2 : 1.2;

    // 2. Crowd Balance Multiplier (higher score = less crowded = higher reward)
    const crowdBalanceMultiplier = Number((0.8 + (crowdScore / 100) * 1.4).toFixed(2));

    // 3. Sustainability Multiplier (1.0 - 1.8)
    const sustainabilityMultiplier = Number((0.9 + (ecoScore / 100) * 0.9).toFixed(2));

    // 4. Tourism Pressure Decay Mechanism
    // If tourism pressure > 70%, decay factor reduces points to protect destination
    let decayFactor = 1.0;
    let decayNotice: string | undefined;

    if (pressure > 75) {
      decayFactor = 0.25;
      decayNotice = "RoamRadar is reducing promotion & rewards of this location to protect it from over-tourism.";
    } else if (pressure > 60) {
      decayFactor = 0.6;
      decayNotice = "High tourism pressure detected: rewards are scaled down to encourage crowd balance.";
    }

    // Redistribution Bonus
    const redistributionBonus = isCrowdRedistribution ? 1.5 : 1.0;

    const rawXp =
      base *
      hiddennessMultiplier *
      crowdBalanceMultiplier *
      sustainabilityMultiplier *
      decayFactor *
      redistributionBonus;

    const finalXp = Math.round(rawXp);
    const finalPoints = Math.round(rawXp * 0.65);
    const impactBonus = Math.min(10, Math.round((ecoScore / 100) * 5 + (isCrowdRedistribution ? 4 : 1)));

    return {
      xp: finalXp,
      points: finalPoints,
      impactScoreBonus: impactBonus,
      decayNotice,
      breakdown: {
        base,
        hiddennessMultiplier,
        crowdBalanceMultiplier,
        sustainabilityMultiplier,
        decayFactor,
      },
    };
  },

  /** Calculates total Impact Score (0-100) based on user behavior */
  calculateImpactScore(
    visitedStatesCount: number,
    gemsDiscoveredCount: number,
    crowdRedistributionCount: number,
    ecoActivitiesCount: number
  ): number {
    const crowdBalance = Math.min(100, 70 + crowdRedistributionCount * 6);
    const sustainability = Math.min(100, 75 + ecoActivitiesCount * 5);
    const localImpact = Math.min(100, 68 + visitedStatesCount * 3 + gemsDiscoveredCount * 4);
    const communityContribution = Math.min(100, 65 + gemsDiscoveredCount * 8);

    return Math.round(
      crowdBalance * 0.3 + sustainability * 0.3 + localImpact * 0.2 + communityContribution * 0.2
    );
  },

  /** Calculates tourism pressure (0-100) for a destination */
  calculateTourismPressure(d: Destination): { score: number; label: string; tone: string } {
    const pressure = Math.min(99, Math.max(10, 100 - d.crowdScore + 5));
    if (pressure >= 78) return { score: pressure, label: "High Pressure (Overcrowded) 🔴", tone: "risk" };
    if (pressure >= 50) return { score: pressure, label: "Moderate Pressure 🟡", tone: "moderate" };
    return { score: pressure, label: "Low Pressure (Balanced) 🟢", tone: "safe" };
  },
};
