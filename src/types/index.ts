export type RiskLevel = "Low" | "Medium" | "High";
export type StatusLevel = "safe" | "moderate" | "caution" | "risk";

export interface Business {
  name: string;
  category: "Eco Hotel" | "Restaurant" | "Guide" | "Adventure" | "Handicraft" | "Café";
  rating: number;
  price: string;
  distanceKm: number;
  ecoScore: number;
}

export interface Hotel {
  id: string;
  state: string;
  city: string;
  name: string;
  category: string;
  priceLow: string;
  pricePeak: string;
  starRating: string;
  amenities: string;
  notes: string;
}

export interface Shop {
  id: string;
  state: string;
  city: string;
  name: string;
  category: string;
  keyProducts: string;
  giTagged: boolean;
  notes: string;
}

export interface Restaurant {
  id: string;
  state: string;
  city: string;
  name: string;
  cuisine: string;
  mustTryDishes: string;
  avgMealPrice: string;
  notes: string;
}

export interface StateSummary {
  state: string;
  coast: "West" | "East" | "Bay of Bengal" | "Arabian Sea";
  coastlineKm: number;
  capital: string;
  keyIndustries: string;
  tourismType: string;
  bestSeason: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  latitude: number;
  longitude: number;
  description: string;
  image: string;
  safetyScore: number;
  weatherScore: number;
  crowdScore: number;
  pollutionScore: number;
  trafficScore: number;
  budgetScore: number;
  ecoScore: number;
  seasonScore: number;
  overallScore: number;
  temperature: number;
  windSpeed: number;
  waveRisk: RiskLevel;
  crowdLevel: RiskLevel;
  pollutionLevel: RiskLevel;
  averageBudget: number;
  bestSeason: string;
  isHidden: boolean;
  isFamilyFriendly: boolean;
  isAdventure: boolean;
  activities: string[];
  nearbyBusinesses: Business[];
  hotels?: Hotel[] | undefined;
  shops?: Shop[] | undefined;
  restaurants?: Restaurant[] | undefined;
}

export interface Weights {
  safety: number;
  weather: number;
  crowd: number;
  pollution: number;
  budget: number;
  eco: number;
  season: number;
}

export type TravelerType = "Solo" | "Couple" | "Family" | "Friends";
export type PreferenceKey = "Safety" | "Low Crowd" | "Budget" | "Eco-Friendly";

export interface UserPreferences {
  budgetTier: "Budget" | "Moderate" | "Luxury";
  travelerType: TravelerType;
  safetyPreference: "Strict" | "Balanced" | "Adventurous";
  sustainabilityPreference: "High" | "Medium";
  crowdPreference: "Quiet Only" | "Moderate OK" | "Any";
  interests: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string | undefined;
  level: number;
  title: string;
  xp: number;
  nextLevelXp: number;
  roamPoints: number;
  impactScore: number;
  visitedStates: string[];
  preferences: UserPreferences;
}

export interface HiddenGem {
  id: string;
  name: string;
  location: string;
  state: string;
  latitude: number;
  longitude: number;
  category: "Secret Beach" | "Viewpoint" | "Local Café" | "Hidden Cove" | "Artisan Spot";
  description: string;
  gemScore: number;
  authenticity: number;
  uniqueness: number;
  safetyScore: number;
  ecoScore: number;
  localImpact: number;
  tourismPressure: number; // 0-100 score
  popularity: number; // %
  verificationStatus: "Community Verified" | "Pending Verification" | "GPS Verified";
  image: string;
  submittedBy: string;
  verificationsCount: number;
  bestTime: string;
  accessNotes: string;
}

export interface GemSubmission {
  name: string;
  location: string;
  state: string;
  latitude: number;
  longitude: number;
  category: string;
  description: string;
  photos: string[];
  bestTime: string;
  safetyInfo: string;
  accessibility: string;
  nearbyBusinesses: string;
}

export interface Package {
  id: string;
  title: string;
  destinationId: string;
  destinationName: string;
  state: string;
  duration: string; // e.g. "3 Days / 2 Nights"
  daysCount: number;
  price: number; // ₹ base cost
  originalPrice: number;
  rating: number;
  safetyScore: number;
  ecoScore: number;
  image: string;
  inclusions: string[];
  description: string;
}

export interface PackageCustomization {
  hotelTier: "3-star" | "4-star" | "5-star";
  transport: "Public" | "Shared" | "Private";
  activities: string[];
}

export interface Booking {
  id: string;
  packageId: string;
  packageTitle: string;
  destinationId: string;
  destinationName: string;
  state: string;
  date: string;
  travelers: number;
  amount: number;
  hotelTier: string;
  transport: string;
  customActivities: string[];
  paymentMethod: "UPI" | "Card" | "Net Banking";
  paymentRef: string;
  status: "Confirmed" | "Completed" | "Cancelled";
  timestamp: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: "Crowd" | "Eco" | "Gem" | "Local" | "Heritage" | "Temple";
  rewardXp: number;
  rewardPoints: number;
  progress: number; // current
  total: number; // target
  isCompleted: boolean;
  icon: string;
}

export interface Deal {
  id: string;
  title: string;
  category: "Eco Stay" | "Local Experience" | "Adventure" | "Dining" | "Temple Pilgrimage" | "Heritage";
  discountText: string;
  pointsRequired: number;
  businessName: string;
  location: string;
  code: string;
  description: string;
}

export interface Review {
  id: string;
  destinationId: string;
  destinationName: string;
  userName: string;
  userAvatar?: string | undefined;
  rating: number;
  safetyRating: number;
  cleanlinessRating: number;
  experienceRating: number;
  valueRating: number;
  ecoRating: number;
  comment: string;
  timestamp: string;
  photos?: string[] | undefined;
  helpfulCount: number;
  isVerified: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "safety" | "reward" | "quest" | "booking" | "gem";
  timestamp: string;
  read: boolean;
}

export interface TripPlanInput {
  destinationId: string;
  startDate: string;
  days: number;
  budget: number;
  travelerType: TravelerType;
  interests: string[];
  preferences: PreferenceKey[];
}

export interface Activity {
  time: string;
  title: string;
  detail: string;
  cost: number;
  distanceKm: number;
  safety: number;
  eco: number;
}

export interface ItineraryDay {
  day: number;
  label: string;
  activities: Activity[];
}

export interface Itinerary {
  destinationId: string;
  destinationName: string;
  days: ItineraryDay[];
  totalCost: number;
  avgSafety: number;
  avgEco: number;
  carbonKg: number;
  notes: string[];
}

export type CoastalCategory =
  | "Seaside"
  | "Coastal_City"
  | "Coastal_Region"
  | "Coastal_Hinterland"
  | "Island"
  | "Coastal_State"
  | "Estuary_River";

export interface Temple {
  templeId: string;
  templeName: string;
  stateUt: string;
  cityOrArea: string;
  primaryDeity: string;
  coastalCategory: CoastalCategory | string;
  latitudeApprox: number | null;
  longitudeApprox: number | null;
  officialReferenceUrl: string;
  openingHours: string;
  entryFeeInr: string;
  festivalDates: string;
  dressCodeAndRules: string;
  accessibilityNotes: string;
  lastVerifiedDate: string;
  verificationStatus: string;
  image?: string | undefined;
  description?: string | undefined;
  significance?: string | undefined;
  verifiedDetails?: boolean | undefined;
}

export interface TempleRecommendation {
  temple: Temple;
  matchScore: number;
  matchReasons: string[];
}

