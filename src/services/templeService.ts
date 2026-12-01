import { DEFAULT_TEMPLES, parseTempleCSV } from "@/data/templesData";
import { DESTINATIONS } from "@/data/destinations";
import { distanceKm } from "@/services/mapsService";
import type { Destination, Temple, TempleRecommendation } from "@/types";

const STORAGE_KEY = "roamradar_temples_dataset_v4";

function loadStoredTemples(): Temple[] {
  // Always use DEFAULT_TEMPLES as the foundational source of truth with verified imagery
  if (typeof window === "undefined") return DEFAULT_TEMPLES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TEMPLES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Re-link images & enrichments from DEFAULT_TEMPLES to guarantee authentic photos
      const defaultMap = new Map(DEFAULT_TEMPLES.map((t) => [t.templeId, t]));
      return parsed.map((item: Temple) => {
        const def = defaultMap.get(item.templeId);
        if (def) {
          return {
            ...item,
            image: def.image,
            description: def.description,
            significance: def.significance,
            verifiedDetails: def.verifiedDetails,
          };
        }
        return item;
      });
    }
  } catch (e) {
    console.error("Failed to parse stored temples:", e);
  }
  return DEFAULT_TEMPLES;
}

function saveTemplesToStorage(temples: Temple[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(temples));
  } catch (e) {
    console.error("Failed to save temples to storage:", e);
  }
}

export const templeService = {
  list(): Temple[] {
    return loadStoredTemples();
  },

  get(templeId: string): Temple | undefined {
    const all = loadStoredTemples();
    return all.find((t) => t.templeId.toLowerCase() === templeId.toLowerCase());
  },

  getAllWithCoordinates(): Temple[] {
    return loadStoredTemples().filter(
      (t) =>
        t.latitudeApprox !== null &&
        t.longitudeApprox !== null &&
        !isNaN(t.latitudeApprox) &&
        !isNaN(t.longitudeApprox)
    );
  },

  search(
    query = "",
    filters?: {
      state?: string;
      coastalCategory?: string;
      deity?: string;
      onlyVerifiedCoords?: boolean;
      onlyVerifiedDetails?: boolean;
      maxDistanceKm?: number;
      nearLat?: number;
      nearLng?: number;
    }
  ): Temple[] {
    let temples = loadStoredTemples();
    const q = query.trim().toLowerCase();

    if (q) {
      temples = temples.filter(
        (t) =>
          t.templeName.toLowerCase().includes(q) ||
          t.stateUt.toLowerCase().includes(q) ||
          t.cityOrArea.toLowerCase().includes(q) ||
          t.primaryDeity.toLowerCase().includes(q) ||
          t.coastalCategory.toLowerCase().includes(q) ||
          t.festivalDates.toLowerCase().includes(q)
      );
    }

    if (filters?.state && filters.state !== "All") {
      temples = temples.filter(
        (t) => t.stateUt.toLowerCase() === filters.state?.toLowerCase()
      );
    }

    if (filters?.coastalCategory && filters.coastalCategory !== "All") {
      temples = temples.filter(
        (t) =>
          t.coastalCategory.toLowerCase() ===
          filters.coastalCategory?.toLowerCase()
      );
    }

    if (filters?.deity && filters.deity !== "All") {
      temples = temples.filter((t) =>
        t.primaryDeity.toLowerCase().includes(filters.deity!.toLowerCase())
      );
    }

    if (filters?.onlyVerifiedCoords) {
      temples = temples.filter(
        (t) => t.latitudeApprox !== null && t.longitudeApprox !== null
      );
    }

    if (filters?.onlyVerifiedDetails) {
      temples = temples.filter((t) => t.verifiedDetails === true);
    }

    if (
      filters?.nearLat !== undefined &&
      filters?.nearLng !== undefined &&
      filters?.maxDistanceKm
    ) {
      const { nearLat, nearLng, maxDistanceKm } = filters;
      temples = temples.filter((t) => {
        if (t.latitudeApprox === null || t.longitudeApprox === null) return false;
        const km = distanceKm(
          [nearLat, nearLng],
          [t.latitudeApprox, t.longitudeApprox]
        );
        return km <= maxDistanceKm;
      });
    }

    return temples;
  },

  getNearbyTemples(
    temple: Temple,
    limit = 4
  ): Array<{ temple: Temple; km: number }> {
    if (temple.latitudeApprox === null || temple.longitudeApprox === null) {
      // If coordinates are missing, fallback to temples in same state
      return loadStoredTemples()
        .filter(
          (t) =>
            t.templeId !== temple.templeId &&
            t.stateUt.toLowerCase() === temple.stateUt.toLowerCase()
        )
        .slice(0, limit)
        .map((t) => ({ temple: t, km: 0 }));
    }

    const validTemples = loadStoredTemples().filter(
      (t) =>
        t.templeId !== temple.templeId &&
        t.latitudeApprox !== null &&
        t.longitudeApprox !== null
    );

    return validTemples
      .map((t) => ({
        temple: t,
        km: distanceKm(
          [temple.latitudeApprox!, temple.longitudeApprox!],
          [t.latitudeApprox!, t.longitudeApprox!]
        ),
      }))
      .sort((a, b) => a.km - b.km)
      .slice(0, limit);
  },

  getNearbyBeaches(
    temple: Temple,
    limit = 3
  ): Array<{ destination: Destination; km: number }> {
    if (temple.latitudeApprox === null || temple.longitudeApprox === null) {
      // Fallback by state match
      return DESTINATIONS.filter(
        (d) => d.state.toLowerCase() === temple.stateUt.toLowerCase()
      )
        .slice(0, limit)
        .map((d) => ({ destination: d, km: 0 }));
    }

    return DESTINATIONS.map((d) => ({
      destination: d,
      km: distanceKm(
        [temple.latitudeApprox!, temple.longitudeApprox!],
        [d.latitude, d.longitude]
      ),
    }))
      .sort((a, b) => a.km - b.km)
      .slice(0, limit);
  },

  getDistinctStates(): string[] {
    const set = new Set(loadStoredTemples().map((t) => t.stateUt));
    return ["All", ...Array.from(set).sort()];
  },

  getDistinctDeities(): string[] {
    const deities = new Set<string>();
    loadStoredTemples().forEach((t) => {
      const parts = t.primaryDeity.split(/[\/,]/).map((p) => p.trim());
      parts.forEach((p) => {
        if (p && p.length > 2 && !p.toLowerCase().includes("various")) {
          deities.add(p);
        }
      });
    });
    return ["All", ...Array.from(deities).sort()];
  },

  getDistinctCategories(): string[] {
    const cats = new Set(loadStoredTemples().map((t) => t.coastalCategory));
    return ["All", ...Array.from(cats).sort()];
  },

  /**
   * Transparent Deterministic AI Temple Recommendation Algorithm
   */
  getRecommendations(params: {
    interests?: string[];
    preferredDeity?: string;
    state?: string;
    travelDuration?: "Half-Day" | "Full-Day" | "Weekend-Pilgrimage";
    coastalFocus?: boolean;
    hasCoordsOnly?: boolean;
    limit?: number;
  }): TempleRecommendation[] {
    const all = loadStoredTemples();
    const {
      interests = [],
      preferredDeity = "",
      state = "All",
      coastalFocus = true,
      hasCoordsOnly = false,
      limit = 6,
    } = params;

    const scored = all
      .filter((t) => {
        if (hasCoordsOnly && (t.latitudeApprox === null || t.longitudeApprox === null)) {
          return false;
        }
        if (state !== "All" && t.stateUt.toLowerCase() !== state.toLowerCase()) {
          return false;
        }
        return true;
      })
      .map((temple) => {
        let score = 50; // base score
        const reasons: string[] = [];

        // Deity match (+30)
        if (
          preferredDeity &&
          preferredDeity !== "All" &&
          temple.primaryDeity.toLowerCase().includes(preferredDeity.toLowerCase())
        ) {
          score += 30;
          reasons.push(`Dedicated to Lord ${temple.primaryDeity} as requested`);
        }

        // Coastal proximity (+15)
        if (
          coastalFocus &&
          (temple.coastalCategory === "Seaside" ||
            temple.coastalCategory === "Island" ||
            temple.coastalCategory === "Coastal_City")
        ) {
          score += 15;
          reasons.push(`Direct oceanfront location (${temple.coastalCategory.replace("_", " ")})`);
        }

        // Verified details and coordinates bonus (+10)
        if (temple.latitudeApprox !== null && temple.longitudeApprox !== null) {
          score += 5;
          reasons.push("GPS coordinates verified for navigation");
        }
        if (temple.verifiedDetails) {
          score += 10;
          reasons.push("High historical and architectural significance");
        }

        // Interest synergy
        if (interests.includes("Architecture") && temple.significance?.includes("architectural")) {
          score += 10;
          reasons.push("Rich architectural features & heritage carvings");
        }
        if (interests.includes("Festivals") && temple.festivalDates && !temple.festivalDates.includes("Verify")) {
          score += 10;
          reasons.push(`Active cultural celebrations & festivals (${temple.festivalDates})`);
        }
        if (interests.includes("Spiritual") || interests.includes("Pilgrimage")) {
          score += 5;
          reasons.push("Revered coastal tirtha shrine");
        }

        const normalizedScore = Math.min(99, Math.max(50, score));

        return {
          temple,
          matchScore: normalizedScore,
          matchReasons: reasons.length > 0 ? reasons : ["Recommended coastal pilgrimage site"],
        };
      });

    return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, limit);
  },

  importCSV(csvString: string): { success: boolean; count: number; error?: string } {
    try {
      const parsed = parseTempleCSV(csvString);
      if (!parsed || parsed.length === 0) {
        return { success: false, count: 0, error: "No valid temple rows found in CSV." };
      }

      // Merge with existing temples by templeId
      const current = loadStoredTemples();
      const currentMap = new Map<string, Temple>(current.map((t) => [t.templeId, t]));

      parsed.forEach((t) => {
        currentMap.set(t.templeId, t);
      });

      const merged = Array.from(currentMap.values());
      saveTemplesToStorage(merged);
      return { success: true, count: parsed.length };
    } catch (e: any) {
      return { success: false, count: 0, error: e?.message || "Error parsing CSV" };
    }
  },

  resetToDefault(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  },

  exportCSV(): string {
    const temples = loadStoredTemples();
    const headers = [
      "temple_id",
      "temple_name",
      "state_ut",
      "city_or_area",
      "primary_deity",
      "coastal_category",
      "latitude_approx",
      "longitude_approx",
      "official_reference_url",
      "opening_hours",
      "entry_fee_inr",
      "festival_dates",
      "dress_code_and_rules",
      "accessibility_notes",
      "last_verified_date",
      "verification_status",
    ];

    const rows = temples.map((t) => [
      t.templeId,
      `"${t.templeName.replace(/"/g, '""')}"`,
      `"${t.stateUt.replace(/"/g, '""')}"`,
      `"${t.cityOrArea.replace(/"/g, '""')}"`,
      `"${t.primaryDeity.replace(/"/g, '""')}"`,
      t.coastalCategory,
      t.latitudeApprox !== null ? t.latitudeApprox : "",
      t.longitudeApprox !== null ? t.longitudeApprox : "",
      `"${t.officialReferenceUrl.replace(/"/g, '""')}"`,
      `"${t.openingHours.replace(/"/g, '""')}"`,
      `"${t.entryFeeInr.replace(/"/g, '""')}"`,
      `"${t.festivalDates.replace(/"/g, '""')}"`,
      `"${t.dressCodeAndRules.replace(/"/g, '""')}"`,
      `"${t.accessibilityNotes.replace(/"/g, '""')}"`,
      `"${t.lastVerifiedDate.replace(/"/g, '""')}"`,
      `"${t.verificationStatus.replace(/"/g, '""')}"`,
    ]);

    return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  },
};
