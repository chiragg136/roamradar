import { DESTINATIONS } from "@/data/destinations";
import { HOTELS, RESTAURANTS, SHOPS, STATE_SUMMARIES } from "@/data/coastalDataset";
import type {
  Activity,
  Destination,
  Itinerary,
  ItineraryDay,
  TripPlanInput,
  Weights,
} from "@/types";
import { crowdService } from "./crowdService";
import { destinationService } from "./destinationService";
import { mapsService } from "./mapsService";
import {
  DEFAULT_WEIGHTS,
  calculateSuitability,
  verdict,
  weightsForPreferences,
} from "./scoring";

/**
 * aiService — the RoamRadar reasoning layer.
 * Deterministic mock "AI": explanations derived from scoring model & coastal master dataset.
 */

export interface Alternative {
  destination: Destination;
  reason: string;
  crowdDelta: number;
  safetyDelta: number;
  ecoDelta: number;
  km: number;
}

function pct(n: number) {
  return `${Math.round(n)}%`;
}

export const aiService = {
  calculateSuitability,

  explainScore(d: Destination, weights: Weights = DEFAULT_WEIGHTS) {
    const { total, contributions } = calculateSuitability(d, weights);
    const sorted = [...contributions].sort((a, b) => b.score - a.score);
    const strengths = sorted.slice(0, 2);
    const weaknesses = [...sorted].reverse().slice(0, 2);
    const v = verdict(total);
    const alts = aiService.findAlternatives(d, 2);

    const summary =
      `${d.name} scores ${total}/100 because ${strengths
        .map((s) => `${s.label.toLowerCase()} is strong (${s.score})`)
        .join(" and ")}. ` +
      `${weaknesses[0].label} (${weaknesses[0].score}) is currently pulling the score down` +
      `${weaknesses[1] ? `, followed by ${weaknesses[1].label.toLowerCase()} (${weaknesses[1].score})` : ""}. ` +
      (alts.length
        ? `RoamRadar found ${alts.length} quieter alternative${alts.length > 1 ? "s" : ""} nearby — ${alts
          .map((a) => a.destination.name)
          .join(" and ")}.`
        : "No stronger alternative was found within range.");

    return {
      total,
      verdict: v,
      summary,
      strengths,
      weaknesses,
      contributions,
      method:
        "Weighted linear model: each factor is scored 0–100, multiplied by its weight, then summed. Weights shift with your traveller preferences.",
    };
  },

  findAlternatives(d: Destination, limit = 3, weights: Weights = DEFAULT_WEIGHTS): Alternative[] {
    return mapsService
      .nearby(d, 14)
      .map(({ dest, km }) => ({ dest, km }))
      .filter(({ dest }) => {
        const better = calculateSuitability(dest, weights).total;
        const current = calculateSuitability(d, weights).total;
        return better > current || dest.crowdScore > d.crowdScore + 10;
      })
      .sort(
        (a, b) =>
          calculateSuitability(b.dest, weights).total - calculateSuitability(a.dest, weights).total,
      )
      .slice(0, limit)
      .map(({ dest, km }) => {
        const crowdDelta = crowdService.density(d) - crowdService.density(dest);
        const safetyDelta = dest.safetyScore - d.safetyScore;
        const ecoDelta = dest.ecoScore - d.ecoScore;
        const bits: string[] = [];
        if (crowdDelta > 0) bits.push(`${pct(crowdDelta)} less crowded`);
        if (safetyDelta > 0) bits.push(`${safetyDelta} points safer`);
        if (ecoDelta > 0) bits.push(`${ecoDelta} points greener`);
        if (dest.averageBudget < d.averageBudget)
          bits.push(`₹${(d.averageBudget - dest.averageBudget).toLocaleString("en-IN")} cheaper`);
        return {
          destination: dest,
          km,
          crowdDelta,
          safetyDelta,
          ecoDelta,
          reason: bits.length
            ? `${bits.slice(0, 3).join(", ")} — and only ${km} km away.`
            : `A comparable coastal experience ${km} km away with a better overall balance.`,
        };
      });
  },

  predictCrowd(d: Destination) {
    return {
      nowPercent: crowdService.density(d),
      label: crowdService.label(d),
      curve: crowdService.predict(d),
      advice:
        crowdService.density(d) > 65
          ? "Visit before 9:00 AM or after 5:30 PM to avoid peak density."
          : "Crowd levels stay comfortable through the day.",
    };
  },

  generateTravelAdvice(d: Destination) {
    const notes: string[] = [];
    if (d.safetyScore < 82) notes.push("Stay within flagged swimming zones — wave activity is elevated.");
    if (d.crowdScore < 60) notes.push("Expect heavy footfall; book stays and transport in advance.");
    if (d.pollutionScore < 78) notes.push("Water quality is below the RoamRadar comfort line; avoid long swims.");
    if (d.ecoScore >= 88) notes.push("Certified eco-friendly destination — support local operators to keep it that way.");
    if (d.averageBudget > 20000) notes.push("Island logistics push costs up; ferry and permit fees dominate the budget.");
    if (!notes.length) notes.push("Conditions are balanced across every RoamRadar factor. Go.");
    notes.push(`Best season: ${d.bestSeason}.`);
    return notes;
  },

  generateItinerary(input: TripPlanInput): Itinerary {
    const d = destinationService.getSync(input.destinationId) ?? DESTINATIONS[0];
    const weights = weightsForPreferences(input.preferences);
    const { total } = calculateSuitability(d, weights);
    const perDay = Math.max(1500, Math.round(input.budget / Math.max(1, input.days)));
    const interests = input.interests.length ? input.interests : ["Beach", "Food"];

    const pool: Array<[string, string, string, number, number, number, number]> = [
      ["07:00", "Sunrise walk on the main shoreline", "Low tide, empty sand, best light of the day.", 0, 0.5, 96, 98],
      ["09:00", `Breakfast at ${d.nearbyBusinesses[1]?.name ?? "a local kitchen"}`, "Locally-owned, supports the coastal economy.", Math.round(perDay * 0.08), 1.2, 94, 90],
      ["11:00", `${d.activities[0]} session`, `RoamRadar's top-rated experience in ${d.name}.`, Math.round(perDay * 0.22), 2.4, d.safetyScore, d.ecoScore],
      ["13:30", "Seafood lunch at the fishing jetty", "Catch-of-the-day thali from a family-run stall.", Math.round(perDay * 0.12), 1.8, 92, 88],
      ["16:00", `${d.activities[1] ?? "Coastal trail"} exploration`, "Timed to avoid the afternoon crowd peak.", Math.round(perDay * 0.18), 3.6, d.safetyScore - 2, d.ecoScore - 3],
      ["18:30", "Sunset point with the RoamRadar safety flag zone", "Patrolled stretch, safest viewing area.", 0, 1.1, 97, 95],
      ["20:00", `Dinner at ${d.nearbyBusinesses[2]?.name ?? "a shoreline restaurant"}`, "Slow-food menu, zero single-use plastic.", Math.round(perDay * 0.16), 2.0, 91, 93],
      ["10:00", `${interests[0]} half-day experience`, "Matched to your selected interests.", Math.round(perDay * 0.26), 5.2, d.safetyScore - 1, d.ecoScore - 5],
      ["15:00", "Local market & handicraft walk", "Direct-from-maker purchases keep money in the village.", Math.round(perDay * 0.1), 2.2, 95, 96],
    ];

    const days: ItineraryDay[] = Array.from({ length: input.days }, (_, i) => {
      const slice = [0, 1, 2, 3, 4, 5, 6].map((k) => pool[(k + i * 2) % pool.length]);
      const activities: Activity[] = slice.map(([time, title, detail, cost, distanceKm, safety, eco]) => ({
        time,
        title,
        detail,
        cost,
        distanceKm,
        safety: Math.max(40, Math.min(99, safety)),
        eco: Math.max(40, Math.min(99, eco)),
      }));
      return {
        day: i + 1,
        label: i === 0 ? "Arrival & shoreline orientation" : `Day ${i + 1} — deeper into ${d.state}`,
        activities,
      };
    });

    return finalise({
      destinationId: d.id,
      destinationName: d.name,
      days,
      totalCost: 0,
      avgSafety: 0,
      avgEco: 0,
      carbonKg: 0,
      notes: [
        `Plan generated for a ${input.travelerType.toLowerCase()} trip with a ₹${input.budget.toLocaleString("en-IN")} budget.`,
        `Suitability under your preferences: ${total}/100.`,
        ...aiService.generateTravelAdvice(d).slice(0, 2),
      ],
    });
  },

  optimizeBudget(it: Itinerary): Itinerary {
    const days = it.days.map((d) => ({
      ...d,
      activities: d.activities.map((a) =>
        a.cost > 0
          ? {
            ...a,
            cost: Math.round(a.cost * 0.72),
            title: a.title.replace("Dinner at", "Shared-table dinner at"),
            detail: `${a.detail} Swapped to the lower-cost local option.`,
          }
          : a,
      ),
    }));
    return finalise({ ...it, days, notes: addNote(it, "Budget optimised: switched to shared transport and local eateries (~28% cheaper).") });
  },

  optimizeSafety(it: Itinerary): Itinerary {
    const days = it.days.map((d) => ({
      ...d,
      activities: d.activities
        .filter((a) => a.safety >= 60)
        .map((a) =>
          a.safety < 90
            ? {
              ...a,
              safety: Math.min(98, a.safety + 9),
              detail: `${a.detail} Rescheduled into the patrolled window with lifeguard cover.`,
            }
            : a,
        ),
    }));
    return finalise({ ...it, days, notes: addNote(it, "Safety optimised: high-exposure activities moved into lifeguard-patrolled hours.") });
  },

  optimizeEco(it: Itinerary): Itinerary {
    const days = it.days.map((d) => ({
      ...d,
      activities: d.activities.map((a) => ({
        ...a,
        eco: Math.min(99, a.eco + 8),
        distanceKm: Number((a.distanceKm * 0.82).toFixed(1)),
        detail: a.eco < 92 ? `${a.detail} Switched to a low-impact, community-run provider.` : a.detail,
      })),
    }));
    return finalise({ ...it, days, notes: addNote(it, "Eco optimised: shared/electric transport and community-run operators cut the footprint.") });
  },

  optimizeTravelTime(it: Itinerary): Itinerary {
    const days = it.days.map((d) => ({
      ...d,
      activities: d.activities
        .map((a) => ({ ...a, distanceKm: Number((a.distanceKm * 0.65).toFixed(1)) }))
        .filter((a, i, arr) => arr.length <= 5 || a.distanceKm < 4),
    }));
    return finalise({ ...it, days, notes: addNote(it, "Travel time reduced: itinerary re-clustered around one walkable coastal zone.") });
  },

  /** Chat brain — routes a question to real product features & dataset telemetry. */
  answer(question: string): {
    text: string;
    destination?: Destination;
    alternatives?: Alternative[];
    action?: { label: string; to: string };
  } {
    const q = question.toLowerCase();
    const all = DESTINATIONS;

    // Check hotel queries
    if (/(hotel|stay|resort|lodge|where to stay|price|room)/.test(q)) {
      const matchHotel = HOTELS.find(
        (h) => q.includes(h.city.toLowerCase()) || q.includes(h.state.toLowerCase()) || q.includes(h.name.toLowerCase())
      );
      if (matchHotel) {
        const dest = all.find((d) => d.state.toLowerCase() === matchHotel.state.toLowerCase());
        return {
          text: `In ${matchHotel.city}, ${matchHotel.name} (${matchHotel.starRating}) is a top-rated ${matchHotel.category}. Rates range from ${matchHotel.priceLow} to ${matchHotel.pricePeak}/night. Amenities: ${matchHotel.amenities}.`,
          destination: dest,
          action: { label: "Explore Hotels & Stays", to: dest ? `/destinations/${dest.id}` : "/explore" },
        };
      }
    }

    // Check food/restaurant queries
    if (/(food|restaurant|eat|thali|dish|curry|halwa|biryani|crab|seafood|dosa)/.test(q)) {
      const matchRest = RESTAURANTS.find(
        (r) => q.includes(r.city.toLowerCase()) || q.includes(r.state.toLowerCase()) || q.includes(r.name.toLowerCase()) || q.includes(r.cuisine.toLowerCase())
      );
      if (matchRest) {
        const dest = all.find((d) => d.state.toLowerCase() === matchRest.state.toLowerCase());
        return {
          text: `In ${matchRest.city}, ${matchRest.name} is famous for ${matchRest.cuisine}. Must-try dishes: ${matchRest.mustTryDishes}. Avg meal price: ${matchRest.avgMealPrice}/person.`,
          destination: dest,
        };
      }
    }

    // Check shop/market/GI tag queries
    if (/(market|shop|gi tag|buy|craft|silk|saree|feni|cashew|chappal)/.test(q)) {
      const matchShop = SHOPS.find(
        (s) => q.includes(s.city.toLowerCase()) || q.includes(s.state.toLowerCase()) || q.includes(s.keyProducts.toLowerCase()) || q.includes(s.name.toLowerCase())
      );
      if (matchShop) {
        return {
          text: `In ${matchShop.city}, visit ${matchShop.name} for ${matchShop.keyProducts}${matchShop.giTagged ? " (GI Tagged authentic craft!)" : ""}. ${matchShop.notes}`,
          action: { label: "View Coastal Passport & Crafts", to: "/passport" },
        };
      }
    }

    // Check state telemetry / coastline km queries
    if (/(coastline|km|length|state info)/.test(q)) {
      const matchState = STATE_SUMMARIES.find((s) => q.includes(s.state.toLowerCase()));
      if (matchState) {
        return {
          text: `${matchState.state} has a coastline of ${matchState.coastlineKm} km along the ${matchState.coast} coast. Capital: ${matchState.capital}. Primary economy: ${matchState.keyIndustries}. Best season to visit: ${matchState.bestSeason}.`,
        };
      }
    }

    const budgetMatch = q.match(/(\d[\d,]{2,})/);
    if (budgetMatch && budgetMatch[1]) {
      const budget = Number(budgetMatch[1].replace(/,/g, ""));
      const match = all
        .filter((d) => d.averageBudget <= budget)
        .sort((a, b) => b.overallScore - a.overallScore)[0];
      if (match) {
        return {
          text: `With ₹${budget.toLocaleString("en-IN")}, ${match.name} in ${match.state} is my best match — suitability ${match.overallScore}/100 at an average trip cost of ₹${match.averageBudget.toLocaleString("en-IN")}.`,
          destination: match,
        };
      }
    }

    if (/(safe|safest|danger|risk)/.test(q)) {
      const match = [...all].sort((a, b) => b.safetyScore - a.safetyScore)[0];
      if (match) {
        return {
          text: `${match.name} is the safest coast on the radar right now — ocean safety ${match.safetyScore}/100, ${match.waveRisk.toLowerCase()} wave risk and lifeguard cover on duty.`,
          destination: match,
          action: { label: "Open Safety Radar", to: "/safety" },
        };
      }
    }

    if (/(quiet|empty|crowd|less crowded|hidden)/.test(q)) {
      const match = [...all].sort((a, b) => b.crowdScore - a.crowdScore)[0];
      if (match) {
        return {
          text: `${match.name} is the quietest option — crowd density is only ${crowdService.density(match)}% and it still scores ${match.overallScore}/100 overall.`,
          destination: match,
          alternatives: aiService.findAlternatives(match, 2),
        };
      }
    }

    if (/(eco|green|sustain|carbon)/.test(q)) {
      const match = [...all].sort((a, b) => b.ecoScore - a.ecoScore)[0];
      if (match) {
        return {
          text: `${match.name} leads on sustainability with an eco score of ${match.ecoScore}/100. Open EcoRoute to see how to cut your trip's carbon further.`,
          destination: match,
          action: { label: "Open EcoRoute", to: "/eco" },
        };
      }
    }

    if (/(goa|crowded today|why)/.test(q)) {
      const baga = all.find((d) => d.id === "baga") ?? all[0];
      if (baga) {
        return {
          text: `North Goa is peaking: ${baga.name} is at ${crowdService.density(baga)}% crowd density because it is peak season and weekend footfall from the Mapusa corridor is high. RoamRadar suggests shifting south.`,
          destination: baga,
          alternatives: aiService.findAlternatives(baga, 2),
        };
      }
    }

    if (/(weekend|where should i go|recommend|plan)/.test(q)) {
      const match = [...all].sort((a, b) => b.overallScore - a.overallScore)[0];
      if (match) {
        return {
          text: `For this weekend I'd send you to ${match.name}, ${match.state} — it holds the highest overall suitability at ${match.overallScore}/100 across safety, crowd and eco factors.`,
          destination: match,
          action: { label: "Plan this trip", to: "/planner" },
        };
      }
    }

    const search = destinationService.search(question);
    if (search.length && search[0]) {
      const dest = search[0];
      return {
        text: `Closest match on the coast: ${dest.name}, ${dest.state} — suitability ${dest.overallScore}/100.`,
        destination: dest,
      };
    }

    return {
      text: "I can help with safety, crowds, budget, eco impact, hotels, local markets & food thalis across India's coast. Try: “Best seafood in Malvan” or “Hotels in Kovalam”.",
      action: { label: "Explore the map", to: "/explore" },
    };
  },
};

function addNote(it: Itinerary, note: string) {
  return [...it.notes.filter((n) => n !== note), note];
}

function finalise(it: Itinerary): Itinerary {
  const acts = it.days.flatMap((d) => d.activities);
  const totalCost = acts.reduce((a, b) => a + b.cost, 0);
  const km = acts.reduce((a, b) => a + b.distanceKm, 0);
  const avgSafety = Math.round(acts.reduce((a, b) => a + b.safety, 0) / (acts.length || 1));
  const avgEco = Math.round(acts.reduce((a, b) => a + b.eco, 0) / (acts.length || 1));
  const carbonKg = Math.round(52 + km * 0.21 + it.days.length * 9 + (100 - avgEco) * 0.4);
  return { ...it, totalCost, avgSafety, avgEco, carbonKg };
}

export function carbonBreakdown(it: Itinerary) {
  const local = Math.round(it.days.flatMap((d) => d.activities).reduce((a, b) => a + b.distanceKm, 0) * 0.21);
  const hotel = it.days.length * 4;
  const food = it.days.length * 2;
  const transport = Math.max(20, it.carbonKg - local - hotel - food);
  return [
    { name: "Transport", value: transport },
    { name: "Local Travel", value: local },
    { name: "Hotel", value: hotel },
    { name: "Food", value: food },
  ];
}
