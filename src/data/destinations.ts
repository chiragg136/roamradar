import type { Business, Destination, RiskLevel } from "@/types";
import { HOTELS, RESTAURANTS, SHOPS, STATE_SUMMARIES } from "./coastalDataset";
import coast1 from "@/assets/coast-1.jpg";
import coast2 from "@/assets/coast-2.jpg";
import coast3 from "@/assets/coast-3.jpg";
import coast4 from "@/assets/coast-4.jpg";

const IMAGES = [coast1, coast2, coast3, coast4];

type Row = [
  id: string,
  name: string,
  state: string,
  lat: number,
  lng: number,
  description: string,
  safety: number,
  weather: number,
  crowd: number, // higher = less crowded (score)
  pollution: number,
  traffic: number,
  budget: number,
  eco: number,
  season: number,
  temp: number,
  wind: number,
  avgBudget: number,
  bestSeason: string,
  flags: string, // h=hidden, f=family, a=adventure
  activities: string,
];

const ROWS: Row[] = [
  // Goa
  ["baga", "Baga Beach", "Goa", 15.5553, 73.7517, "Goa's most famous party shoreline — wide sands, water sports and relentless energy.", 88, 91, 54, 84, 48, 78, 72, 86, 31, 14, 18000, "Nov – Feb", "a", "Water Sports,Nightlife,Local Food,Shacks"],
  ["agonda", "Agonda Beach", "Goa", 15.0435, 73.9855, "A long, calm, turtle-nesting bay in South Goa with almost no commercial noise.", 96, 92, 88, 94, 86, 82, 97, 90, 29, 11, 14000, "Nov – Mar", "hf", "Swimming,Sunset,Photography,Local Food,Nature"],
  ["morjim", "Morjim Beach", "Goa", 15.6297, 73.7333, "Quiet North Goa stretch known for Olive Ridley turtles and long sunset walks.", 94, 90, 79, 90, 78, 80, 92, 88, 30, 13, 15500, "Nov – Feb", "hf", "Turtle Watching,Sunset,Kite Surfing,Photography"],
  ["palolem", "Palolem Beach", "Goa", 15.0099, 74.0233, "A crescent bay framed by headlands, ideal for kayaking and silent discos.", 91, 90, 66, 89, 70, 76, 89, 89, 30, 12, 16500, "Nov – Mar", "fa", "Kayaking,Swimming,Sunset,Local Food"],
  
  // Kerala
  ["varkala", "Varkala Beach", "Kerala", 8.7379, 76.7163, "Dramatic red cliffs above a mineral-spring beach with a clifftop cafe strip.", 89, 88, 71, 87, 66, 81, 88, 87, 30, 15, 13500, "Oct – Mar", "fa", "Cliff Walk,Ayurveda,Sunset,Paragliding"],
  ["kovalam", "Kovalam Beach", "Kerala", 8.4004, 76.9784, "Three crescent beaches with a lighthouse, lifeguards and calm swimming zones.", 92, 89, 62, 85, 60, 79, 84, 86, 31, 12, 14500, "Sep – Mar", "f", "Swimming,Lighthouse,Ayurveda,Local Food"],
  ["marari", "Marari Beach", "Kerala", 9.6017, 76.2997, "A working fishing village beach with coconut groves and near-zero crowds.", 95, 87, 90, 92, 88, 85, 94, 84, 30, 10, 11500, "Oct – Mar", "hf", "Fishing Village,Cycling,Swimming,Local Food"],
  ["bekal", "Bekal Beach", "Kerala", 12.3906, 75.0329, "Fort-side beach in North Kerala with wide sands and monsoon drama.", 90, 84, 87, 90, 84, 88, 90, 80, 29, 16, 9500, "Nov – Feb", "hf", "Fort Visit,Photography,Sunset,Backwaters"],
  ["cherai", "Cherai Beach", "Kerala", 10.1417, 76.1786, "Shallow, dolphin-visited beach with backwaters running parallel to the sea.", 91, 86, 76, 84, 74, 86, 85, 83, 31, 13, 10500, "Oct – Feb", "f", "Swimming,Backwaters,Dolphin Spotting,Local Food"],

  // Karnataka
  ["gokarna", "Gokarna Main Beach", "Karnataka", 14.5479, 74.3188, "Temple town beach that opens onto a chain of trekkable hidden coves.", 86, 87, 68, 83, 68, 89, 86, 85, 31, 14, 9000, "Oct – Mar", "a", "Beach Trek,Temples,Sunset,Camping"],
  ["om-beach", "Om Beach", "Karnataka", 14.5116, 74.3179, "Twin-crescent beach shaped like the Om symbol, reached by cliff path.", 84, 86, 72, 85, 70, 88, 88, 84, 31, 15, 9500, "Oct – Mar", "ha", "Trekking,Swimming,Sunset,Photography"],
  ["kudle", "Kudle Beach", "Karnataka", 14.5347, 74.3126, "Laid-back sandy bay with cafes and a slow, barefoot rhythm.", 85, 86, 74, 84, 72, 90, 87, 83, 31, 14, 8500, "Oct – Mar", "h", "Swimming,Yoga,Sunset,Local Food"],
  ["murudeshwar", "Murudeshwar Beach", "Karnataka", 14.0942, 74.4844, "Beach beneath a towering Shiva statue, and Karnataka's dive gateway.", 88, 85, 78, 82, 74, 87, 82, 82, 31, 16, 9800, "Nov – Feb", "fa", "Scuba Diving,Temples,Photography,Boating"],
  ["malpe", "Malpe Beach", "Karnataka", 13.3494, 74.7043, "Blue-flag beach with ferries to the basalt columns of St. Mary's Island.", 90, 85, 70, 86, 72, 85, 86, 82, 30, 15, 10200, "Oct – Feb", "f", "Island Ferry,Water Sports,Swimming,Seafood"],
  ["karwar", "Karwar Beach", "Karnataka", 14.8038, 74.1240, "Naval gateway beach where Rabindranath Tagore drew poetic inspiration.", 92, 86, 82, 90, 80, 88, 91, 85, 30, 13, 8900, "Oct – Mar", "hf", "Navy Museum,Devbagh Island,Tagore Beach,Seafood"],

  // Maharashtra
  ["tarkarli", "Tarkarli Beach", "Maharashtra", 16.0333, 73.4667, "Clearwater Konkan beach famous for snorkelling and houseboat stays.", 89, 84, 82, 88, 80, 84, 88, 81, 30, 15, 10800, "Nov – Mar", "ha", "Snorkelling,Scuba Diving,Houseboat,Dolphin Spotting"],
  ["alibaug", "Alibaug Beach", "Maharashtra", 18.6414, 72.8722, "Mumbai's weekend coast — sea fort views and busy Saturday sands.", 82, 80, 48, 74, 44, 76, 70, 78, 32, 17, 12500, "Nov – Feb", "f", "Fort Visit,Horse Riding,Sunset,Street Food"],
  ["ganpatipule", "Ganpatipule Beach", "Maharashtra", 17.145, 73.2669, "Temple beach with clean white sand and a quiet Konkan pace.", 90, 83, 80, 87, 78, 86, 85, 80, 31, 14, 8800, "Oct – Feb", "hf", "Temples,Swimming,Sunset,Konkan Food"],
  ["diveagar", "Diveagar Beach", "Maharashtra", 18.1667, 73.0, "A long, empty stretch of Konkan sand with suru groves behind it.", 91, 82, 89, 89, 86, 88, 89, 79, 31, 15, 7800, "Nov – Feb", "hf", "Walking,Birdwatching,Sunset,Local Homestays"],
  ["kashid", "Kashid Beach", "Maharashtra", 18.4306, 72.8875, "White sand and casuarina trees between two rocky headlands.", 87, 82, 66, 82, 62, 83, 80, 79, 32, 16, 9200, "Nov – Feb", "fa", "Water Sports,Swimming,Camping,Sunset"],

  // Gujarat
  ["mandvi", "Mandvi Beach", "Gujarat", 22.8333, 69.35, "Kutch shipbuilding town with windmills lining a broad Arabian Sea beach.", 88, 79, 84, 80, 82, 90, 78, 76, 33, 21, 7200, "Nov – Feb", "hf", "Ship Yard,Camel Ride,Sunset,Kutchi Food"],
  ["dwarka", "Dwarka Beach", "Gujarat", 22.2394, 68.9678, "Pilgrimage coast with strong currents and dramatic evening aartis.", 76, 78, 58, 76, 58, 88, 74, 75, 33, 24, 8200, "Oct – Feb", "f", "Temples,Sunset,Photography,Boating"],
  ["tithal", "Tithal Beach", "Gujarat", 20.5875, 72.8975, "Rare black-sand beach in South Gujarat, popular with local families.", 84, 78, 72, 74, 72, 91, 74, 74, 32, 18, 6200, "Nov – Feb", "hf", "Walking,Temples,Street Food,Sunset"],
  ["diu-nagoa", "Nagoa Beach (Diu)", "Gujarat", 20.7100, 70.9200, "HORSESHOE shaped palm-fringed beach with Portuguese heritage forts.", 92, 85, 78, 90, 75, 84, 86, 84, 30, 14, 7500, "Oct – Feb", "hf", "Forts,Swimming,Water Sports,Seafood"],

  // Tamil Nadu
  ["marina", "Marina Beach", "Tamil Nadu", 13.05, 80.2824, "One of the world's longest urban beaches — dense, loud and unmissable.", 68, 78, 34, 62, 32, 84, 58, 76, 33, 18, 9500, "Nov – Feb", "f", "Promenade,Street Food,Sunrise,People Watching"],
  ["mahabalipuram", "Mahabalipuram Beach", "Tamil Nadu", 12.6208, 80.1945, "UNESCO shore temples with surf schools on the sand beside them.", 83, 81, 64, 78, 62, 82, 79, 79, 32, 17, 10500, "Nov – Feb", "fa", "Surfing,Shore Temple,Photography,Seafood"],
  ["dhanushkodi", "Dhanushkodi Beach", "Tamil Nadu", 9.1524, 79.4406, "A ghost-town sandbar where two seas meet — stark, windy and unforgettable.", 74, 79, 86, 88, 84, 87, 86, 75, 33, 26, 7500, "Oct – Feb", "ha", "Ghost Town,Photography,Birdwatching,Sunrise"],
  ["kanyakumari", "Kanyakumari Beach", "Tamil Nadu", 8.0883, 77.5385, "Confluence of three oceans where sunrises and sunsets happen over the sea.", 88, 84, 60, 82, 65, 85, 82, 84, 30, 14, 8500, "Oct – Mar", "f", "Sunrise,Sunset,Vivekananda Rock,Seashells"],

  // Andhra Pradesh
  ["rk-beach", "RK Beach", "Andhra Pradesh", 17.7115, 83.3213, "Visakhapatnam's seafront promenade with a submarine museum on the sand.", 80, 80, 56, 72, 54, 85, 70, 78, 32, 19, 8600, "Oct – Feb", "f", "Promenade,Museum,Sunrise,Street Food"],
  ["rushikonda", "Rushikonda Beach", "Andhra Pradesh", 17.7826, 83.3849, "Golden crescent below forested hills, Vizag's cleanest swimming beach.", 87, 82, 74, 84, 72, 86, 82, 79, 31, 17, 9100, "Oct – Feb", "fa", "Swimming,Water Sports,Sunrise,Trekking"],
  ["suryalanka", "Suryalanka Beach (Bapatla)", "Andhra Pradesh", 15.8450, 80.5220, "Spacious, flat-sand beach along the Bay of Bengal near Guntur.", 85, 81, 80, 82, 78, 88, 80, 78, 31, 15, 6800, "Nov – Feb", "hf", "Swimming,Sunrise,Seafood,Local Markets"],

  // Odisha
  ["puri", "Puri Beach", "Odisha", 19.7983, 85.8249, "Pilgrimage beach with sand art, sunrise crowds and strong surf.", 72, 79, 42, 68, 40, 89, 66, 77, 32, 22, 7600, "Oct – Feb", "f", "Sunrise,Sand Art,Temples,Seafood"],
  ["chandipur", "Chandipur Beach", "Odisha", 21.4667, 87.0167, "The vanishing sea — tides retreat up to five kilometres twice a day.", 85, 78, 88, 82, 86, 90, 84, 74, 32, 20, 6400, "Nov – Feb", "hf", "Tide Walk,Birdwatching,Photography,Local Food"],
  ["gopalpur", "Gopalpur-on-Sea", "Odisha", 19.2646, 84.9053, "Faded colonial port town with a wide, quiet, casuarina-backed beach.", 82, 78, 85, 84, 84, 88, 83, 75, 32, 21, 6800, "Nov – Feb", "hf", "Lighthouse,Walking,Sunrise,Seafood"],

  // West Bengal
  ["digha", "Digha Beach", "West Bengal", 21.6266, 87.5074, "West Bengal's premier beach resort — casuarina groves, sea aquariums & seafood.", 80, 78, 54, 72, 52, 86, 72, 76, 31, 18, 7200, "Oct – Feb", "f", "Aquarium,Seafood,Sunrise,Promenade"],
  ["mandarmani", "Mandarmani Beach", "West Bengal", 21.6667, 87.7, "Drivable beach near Kolkata with red crabs and shallow water.", 78, 76, 58, 70, 56, 86, 68, 73, 32, 20, 7200, "Oct – Feb", "f", "Beach Drive,Crab Spotting,Sunrise,Seafood"],
  ["bakkhali", "Bakkhali Beach", "West Bengal", 21.5629, 88.2621, "Sundarbans-edge beach with mangroves, mudflats and low footfall.", 81, 75, 83, 76, 82, 89, 80, 72, 31, 19, 6100, "Nov – Feb", "hf", "Mangroves,Birdwatching,Sunset,Local Food"],

  // Andaman & Nicobar Islands
  ["radhanagar", "Radhanagar Beach", "Andaman & Nicobar", 11.9835, 92.9525, "Havelock's celebrated white-sand beach with turquoise, swimmable water.", 95, 93, 72, 96, 88, 62, 93, 91, 30, 12, 26000, "Nov – Apr", "fa", "Swimming,Snorkelling,Sunset,Photography"],
  ["elephant-beach", "Elephant Beach", "Andaman & Nicobar", 12.0225, 92.9528, "Shallow reef beach reached by boat — Andaman's snorkelling classroom.", 90, 92, 68, 95, 86, 60, 90, 90, 30, 13, 27500, "Nov – Apr", "a", "Snorkelling,Sea Walk,Jet Ski,Reef Viewing"],
  ["neil-bharatpur", "Bharatpur Beach", "Andaman & Nicobar", 11.8333, 93.0333, "Neil Island's calm lagoon with glass-bottom boats over live coral.", 93, 92, 84, 96, 90, 64, 95, 90, 30, 11, 24000, "Nov – Apr", "hf", "Glass Boat,Snorkelling,Swimming,Coral Viewing"],

  // Lakshadweep
  ["agatti-beach", "Agatti Lagoon Beach", "Lakshadweep", 10.8533, 72.1944, "Crystal clear turquoise coral lagoon with pristine diving and white sands.", 96, 94, 92, 98, 90, 70, 98, 92, 29, 10, 22000, "Oct – May", "hfa", "Coral Diving,Snorkelling,Kayaking,Lagoon Walk"],
  ["bangaram", "Bangaram Atoll Beach", "Lakshadweep", 10.9397, 72.2867, "Uninhabited coral atoll resort with bioluminescent plankton at night.", 97, 95, 95, 99, 92, 65, 99, 94, 29, 9, 32000, "Oct – May", "hfa", "Scuba Diving,Bioluminescence,Lagoon,Private Island"],

  // Puducherry
  ["promenade-pondy", "Promenade Beach", "Puducherry", 11.9338, 79.8359, "Iconic French Quarter oceanfront rocky walk, Gandhi statue & heritage cafes.", 89, 88, 64, 85, 62, 82, 88, 88, 30, 14, 12800, "Oct – Mar", "f", "French Heritage Walk,Sunrise,Bakeries,Cafes"],
  ["paradise-beach", "Paradise Beach (Chunnambar)", "Puducherry", 11.8797, 79.8167, "Golden sandbar island reached by ferry across backwaters in Pondicherry.", 91, 87, 76, 88, 70, 84, 90, 86, 30, 13, 11500, "Oct – Mar", "fa", "Backwater Ferry,Swimming,Water Sports,Beach Volley"]
];

function level(score: number, invert = false): RiskLevel {
  const s = invert ? 100 - score : score;
  if (s >= 78) return "Low";
  if (s >= 55) return "Medium";
  return "High";
}

function buildBusinesses(id: string, eco: number, destState: string, destName: string): Business[] {
  // Pull real state-specific businesses if available
  const stateHotels = HOTELS.filter((h) => h.state.toLowerCase() === destState.toLowerCase());
  const stateRests = RESTAURANTS.filter((r) => r.state.toLowerCase() === destState.toLowerCase());
  const stateShops = SHOPS.filter((s) => s.state.toLowerCase() === destState.toLowerCase());

  const list: Business[] = [];

  if (stateHotels.length > 0) {
    const h = stateHotels[0];
    list.push({
      name: h.name,
      category: "Eco Hotel",
      rating: 4.8,
      price: h.priceLow,
      distanceKm: 0.8,
      ecoScore: Math.min(99, eco + 2),
    });
  }
  if (stateRests.length > 0) {
    const r = stateRests[0];
    list.push({
      name: r.name,
      category: "Restaurant",
      rating: 4.7,
      price: r.avgMealPrice.split("–")[0] || "₹300",
      distanceKm: 1.2,
      ecoScore: Math.min(98, eco),
    });
  }
  if (stateShops.length > 0) {
    const s = stateShops[0];
    list.push({
      name: s.name,
      category: "Handicraft",
      rating: 4.6,
      price: "₹",
      distanceKm: 1.5,
      ecoScore: Math.min(96, eco - 2),
    });
  }

  // Fallback defaults if list is short
  if (list.length < 3) {
    list.push(
      { name: `${destName} Eco Resort`, category: "Eco Hotel", rating: 4.5, price: "₹3,500", distanceKm: 0.5, ecoScore: eco },
      { name: "Local Coastal Kitchen", category: "Restaurant", rating: 4.4, price: "₹400", distanceKm: 1.0, ecoScore: eco - 1 },
      { name: "Traditional Village Handicrafts", category: "Handicraft", rating: 4.6, price: "₹200", distanceKm: 1.8, ecoScore: eco + 1 },
    );
  }

  return list;
}

export const DESTINATIONS: Destination[] = ROWS.map((r, idx) => {
  const [
    id, name, state, latitude, longitude, description,
    safetyScore, weatherScore, crowdScore, pollutionScore, trafficScore,
    budgetScore, ecoScore, seasonScore, temperature, windSpeed,
    averageBudget, bestSeason, flags, activities,
  ] = r;

  const overallScore = Math.round(
    safetyScore * 0.25 + weatherScore * 0.15 + crowdScore * 0.15 +
    pollutionScore * 0.1 + budgetScore * 0.1 + ecoScore * 0.15 + seasonScore * 0.1,
  );

  // Match state dataset items
  const matchedHotels = HOTELS.filter((h) => h.state.toLowerCase() === state.toLowerCase());
  const matchedShops = SHOPS.filter((s) => s.state.toLowerCase() === state.toLowerCase());
  const matchedRestaurants = RESTAURANTS.filter((res) => res.state.toLowerCase() === state.toLowerCase());

  return {
    id, name, state, latitude, longitude, description,
    image: IMAGES[idx % IMAGES.length],
    safetyScore, weatherScore, crowdScore, pollutionScore, trafficScore,
    budgetScore, ecoScore, seasonScore, overallScore,
    temperature, windSpeed,
    waveRisk: level(safetyScore),
    crowdLevel: level(crowdScore),
    pollutionLevel: level(pollutionScore),
    averageBudget, bestSeason,
    isHidden: flags.includes("h"),
    isFamilyFriendly: flags.includes("f"),
    isAdventure: flags.includes("a"),
    activities: activities.split(","),
    nearbyBusinesses: buildBusinesses(id, ecoScore, state, name),
    hotels: matchedHotels,
    shops: matchedShops,
    restaurants: matchedRestaurants,
  };
});

export const STATES = Array.from(new Set(DESTINATIONS.map((d) => d.state))).sort();
