export type TransportMode =
  | "walk"
  | "cab"
  | "bus"
  | "train"
  | "ferry"
  | "shared_auto";

export type MultimodalCategory =
  | "lowest-cost"
  | "fastest"
  | "balanced"
  | "scenic-waterway";

export interface MultimodalLeg {
  id: string;
  mode: TransportMode;
  modeTitle: string; // e.g. "Walk to Gateway of India Jetty", "Kochi Water Metro Line 1"
  carrierOrProvider?: string | undefined; // e.g. "Kochi Water Metro Ltd", "Konkan Railway (MEMU 10103)"
  fromName: string;
  toName: string;
  fromCoords: [number, number];
  toCoords: [number, number];
  distanceKm: number;
  durationMinutes: number;
  fareInr: number;
  carbonKg: number;
  frequencyOrSchedule?: string | undefined; // e.g. "Every 15 mins", "Leaves 08:30, 09:15"
  instructions: string; // e.g. "Board electric ferry at Jetty Platform 2. Contactless QR accepted."
  walkSavedNotice?: string | undefined; // e.g. "Walking 350m here bypasses ₹180 surge tariff"
  status: "on-time" | "slight-delay" | "active";
  isScenic?: boolean | undefined;
}

export interface SmartWalkingRecommendation {
  description: string;
  savingsInr: number;
  walkDistanceMeters: number;
  walkMinutes: number;
}

export interface MultimodalJourney {
  id: string;
  category: MultimodalCategory;
  categoryLabel: string; // e.g. "Lowest Cost", "Fastest Route", "Balanced (Recommended)"
  badgeText: string;
  badgeColor: string;
  summary: string;
  totalFareInr: number;
  totalDurationMinutes: number;
  totalDistanceKm: number;
  walkingDistanceKm: number;
  transfersCount: number;
  carbonKg: number;
  legs: MultimodalLeg[];
  convenienceScore: number; // 0-100
  savingsVsDirectCab: {
    savedInr: number;
    percentageSaved: number;
    timeDiffMinutes: number; // e.g. +12 mins or -5 mins
  };
  smartWalkingRecommendation?: SmartWalkingRecommendation | undefined;
  tags: string[];
}

export interface DirectCabBaseline {
  mode: "cab";
  provider: string;
  fareInr: number;
  durationMinutes: number;
  distanceKm: number;
  carbonKg: number;
  surgeActive: boolean;
}

export interface TransitHub {
  id: string;
  name: string;
  cityOrArea: string;
  state: string;
  type: "rail_station" | "bus_terminus" | "ferry_jetty" | "airport" | "landmark";
  coords: [number, number];
}

export interface MultimodalCorridorPreset {
  id: string;
  title: string;
  state: string;
  tagline: string;
  origin: string;
  destination: string;
  originCoords: [number, number];
  destCoords: [number, number];
  directCabBaseline: DirectCabBaseline;
  routes: MultimodalJourney[];
}
