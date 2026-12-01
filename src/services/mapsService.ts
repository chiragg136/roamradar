import type { Destination } from "@/types";
import { DESTINATIONS } from "@/data/destinations";

/** mapsService — DEMO MODE. Future: Google/Mapbox Places + Directions. */
export const INDIA_CENTER: [number, number] = [15.4, 78.5];

export function distanceKm(a: [number, number], b: [number, number]) {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export const mapsService = {
  isLive: () => false,
  nearby(d: Destination, limit = 5) {
    return DESTINATIONS.filter((x) => x.id !== d.id)
      .map((x) => ({ dest: x, km: distanceKm([d.latitude, d.longitude], [x.latitude, x.longitude]) }))
      .sort((a, b) => a.km - b.km)
      .slice(0, limit);
  },
  /** Simulated emergency points of interest around a destination. */
  emergencyPoints(d: Destination) {
    return [
      { type: "Lifeguard Tower", name: `${d.name} Lifeguard Post 2`, km: 0.6, phone: "1093" },
      { type: "Hospital", name: `${d.state} Coastal Community Hospital`, km: 4.2, phone: "108" },
      { type: "Police Station", name: `${d.name.split(" ")[0]} Coastal Police`, km: 3.1, phone: "112" },
      { type: "Safe Zone", name: `${d.name} Flagged Swim Zone (North)`, km: 0.9, phone: "—" },
    ];
  },
};
