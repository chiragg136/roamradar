import { DESTINATIONS } from "@/data/destinations";
import { HOTELS, RESTAURANTS, SHOPS } from "@/data/coastalDataset";
import type { Destination, Hotel, Restaurant, Shop } from "@/types";

const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms));

export const destinationService = {
  listSync(): Destination[] {
    return DESTINATIONS;
  },
  async list(): Promise<Destination[]> {
    await delay();
    return DESTINATIONS;
  },
  async get(id: string): Promise<Destination | undefined> {
    await delay(100);
    return DESTINATIONS.find((d) => d.id === id);
  },
  getSync(id: string): Destination | undefined {
    return DESTINATIONS.find((d) => d.id === id);
  },
  search(query: string): Destination[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const intents: Record<string, (d: Destination) => boolean> = {
      quiet: (d) => d.crowdScore >= 80,
      empty: (d) => d.crowdScore >= 80,
      hidden: (d) => d.isHidden,
      safe: (d) => d.safetyScore >= 90,
      family: (d) => d.isFamilyFriendly,
      adventure: (d) => d.isAdventure,
      eco: (d) => d.ecoScore >= 88,
      green: (d) => d.ecoScore >= 88,
      cheap: (d) => d.averageBudget <= 10000,
      budget: (d) => d.averageBudget <= 12000,
      clean: (d) => d.pollutionScore >= 86,
    };

    const intentKey = Object.keys(intents).find((k) => q.includes(k));
    const predicate = intentKey ? intents[intentKey] : undefined;
    const base = predicate ? DESTINATIONS.filter(predicate) : DESTINATIONS;

    const textual = base.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.activities.some((a) => a.toLowerCase().includes(q)) ||
        d.hotels?.some((h) => h.name.toLowerCase().includes(q) || h.city.toLowerCase().includes(q)) ||
        d.restaurants?.some((r) => r.name.toLowerCase().includes(q) || r.mustTryDishes.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)) ||
        d.shops?.some((s) => s.name.toLowerCase().includes(q) || s.keyProducts.toLowerCase().includes(q)),
    );

    const results = textual.length ? textual : intentKey ? base : [];
    return results.sort((a, b) => b.overallScore - a.overallScore).slice(0, 8);
  },

  searchHotels(query: string): Hotel[] {
    const q = query.trim().toLowerCase();
    if (!q) return HOTELS.slice(0, 10);
    return HOTELS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.state.toLowerCase().includes(q) ||
        h.category.toLowerCase().includes(q) ||
        h.amenities.toLowerCase().includes(q) ||
        h.notes.toLowerCase().includes(q)
    );
  },

  searchShops(query: string): Shop[] {
    const q = query.trim().toLowerCase();
    if (!q) return SHOPS.slice(0, 10);
    return SHOPS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q) ||
        s.keyProducts.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
  },

  searchRestaurants(query: string): Restaurant[] {
    const q = query.trim().toLowerCase();
    if (!q) return RESTAURANTS.slice(0, 10);
    return RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.mustTryDishes.toLowerCase().includes(q)
    );
  },
};
