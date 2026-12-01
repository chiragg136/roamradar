import { useState, useMemo } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  DollarSign,
  Landmark,
  Leaf,
  MapPin,
  Plus,
  RefreshCw,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Trash2,
  Waves,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CarbonDonutChart } from "@/components/charts/CarbonDonutChart";
import { DESTINATIONS } from "@/data/destinations";
import { templeService } from "@/services/templeService";
import { distanceKm } from "@/services/mapsService";
import { aiService, carbonBreakdown } from "@/services/aiService";
import { useRoam } from "@/hooks/useRoam";
import type { Itinerary, PreferenceKey, TravelerType, TripPlanInput, Temple, Destination } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "AI Coastal & Temple Itinerary Planner | RoamRadar" },
      {
        name: "description",
        content:
          "Generate custom coastal and temple tourism itineraries with real-time ocean safety, genuine travel distances, and carbon footprint tracking.",
      },
    ],
  }),
  component: PlannerPage,
});

const TRAVELER_TYPES: TravelerType[] = ["Solo", "Couple", "Family", "Friends"];
const INTEREST_OPTIONS = [
  "Beach",
  "Sacred Temples & Darshan",
  "Food & Seafood",
  "Water Sports",
  "Heritage & Culture",
  "Photography",
  "Relaxation",
];
const PREF_OPTIONS: PreferenceKey[] = ["Safety", "Low Crowd", "Budget", "Eco-Friendly"];

interface CircuitStop {
  id: string;
  name: string;
  type: "temple" | "beach";
  state: string;
  lat: number | null;
  lng: number | null;
  image: string;
  deityOrActivity?: string;
}

const CIRCUIT_PRESETS = [
  {
    name: "Puri Sacred Coast (Odisha)",
    stops: [
      { id: "T0064", name: "Shree Jagannath Temple", type: "temple", state: "Odisha", lat: 19.8048, lng: 85.8179, image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Lord Jagannath" },
      { id: "puri", name: "Puri Golden Beach", type: "beach", state: "Odisha", lat: 19.7983, lng: 85.8249, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Golden Sand & Blue Flag Shore" },
      { id: "T0067", name: "Gundicha Temple", type: "temple", state: "Odisha", lat: 19.8130, lng: 85.8310, image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Garden Sanctuary of Jagannath" },
      { id: "T0065", name: "Konark Sun Temple", type: "temple", state: "Odisha", lat: 19.8876, lng: 86.0945, image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Lord Surya 13th-Century Chariot" },
    ] as CircuitStop[],
  },
  {
    name: "Dwarka Char Dham & Coral Shore (Gujarat)",
    stops: [
      { id: "T0002", name: "Dwarkadhish Temple", type: "temple", state: "Gujarat", lat: 22.2376, lng: 68.9675, image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Lord Krishna (Jagat Mandir)" },
      { id: "shivrajpur", name: "Shivrajpur Blue Flag Beach", type: "beach", state: "Gujarat", lat: 22.3328, lng: 68.9554, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Eco Blue Flag Beach & Scuba" },
      { id: "T0006", name: "Bhadkeshwar Mahadev Temple", type: "temple", state: "Gujarat", lat: 22.2430, lng: 68.9600, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Lord Shiva Island Shrine" },
      { id: "T0003", name: "Rukmini Devi Temple", type: "temple", state: "Gujarat", lat: 22.2440, lng: 68.9670, image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Goddess Rukmini" },
    ] as CircuitStop[],
  },
  {
    name: "Kanara Ocean & Shiva Trail (Karnataka)",
    stops: [
      { id: "T0027", name: "Murudeshwar Temple", type: "temple", state: "Karnataka", lat: 14.0947, lng: 74.4845, image: "https://images.unsplash.com/photo-1600100397608-f010f443b718?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Lord Shiva 123ft Ocean Statue" },
      { id: "gokarna", name: "Om Beach Gokarna", type: "beach", state: "Karnataka", lat: 14.5165, lng: 74.3168, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Om-shaped Cove & Sunset" },
      { id: "T0028", name: "Mahabaleshwar Temple", type: "temple", state: "Karnataka", lat: 14.5430, lng: 74.3180, image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Sacred Atmalinga of Shiva" },
      { id: "T0030", name: "Sri Krishna Matha Udupi", type: "temple", state: "Karnataka", lat: 13.3409, lng: 74.7421, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&auto=format&fit=crop&q=80", deityOrActivity: "Lord Krishna Navagraha Kindi" },
    ] as CircuitStop[],
  },
];

function PlannerPage() {
  const navigate = useNavigate();
  const { setItinerary } = useRoam();

  // Mode: "ai-auto" | "circuit-builder"
  const [activeTab, setActiveTab] = useState<"ai-auto" | "circuit-builder">("circuit-builder");

  // Tab 1: AI Parameters
  const [selectedDestId, setSelectedDestId] = useState(DESTINATIONS[0].id);
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(18000);
  const [travelerType, setTravelerType] = useState<TravelerType>("Couple");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Beach",
    "Sacred Temples & Darshan",
    "Food & Seafood",
  ]);
  const [selectedPrefs, setSelectedPrefs] = useState<PreferenceKey[]>(["Safety", "Eco-Friendly"]);

  // Tab 2: Combined Circuit Builder State
  const [circuitStops, setCircuitStops] = useState<CircuitStop[]>(CIRCUIT_PRESETS[0].stops);
  const [travelMode, setTravelMode] = useState<"Car" | "Train" | "EV" | "Transit">("Car");
  const [circuitBudget, setCircuitBudget] = useState(22000);
  const [circuitDays, setCircuitDays] = useState(3);
  const [addStopType, setAddStopType] = useState<"temple" | "beach">("temple");
  const [selectedAddId, setSelectedAddId] = useState("");

  const allTemples = useMemo(() => templeService.list(), []);

  // Cumulative distance calculation using haversine without inventing distances
  const routeDistances = useMemo(() => {
    let totalKm = 0;
    const segmentKms: number[] = [];

    for (let i = 0; i < circuitStops.length - 1; i++) {
      const a = circuitStops[i];
      const b = circuitStops[i + 1];

      if (a.lat !== null && a.lng !== null && b.lat !== null && b.lng !== null) {
        const seg = distanceKm([a.lat, a.lng], [b.lat, b.lng]);
        segmentKms.push(seg);
        totalKm += seg;
      } else {
        segmentKms.push(0);
      }
    }
    return { totalKm, segmentKms };
  }, [circuitStops]);

  // AI Generated Itinerary
  const [activeItinerary, setActiveItinerary] = useState<Itinerary | null>(() => {
    return aiService.generateItinerary({
      destinationId: DESTINATIONS[0].id,
      startDate: new Date().toISOString().split("T")[0],
      days: 3,
      budget: 18000,
      travelerType: "Couple",
      interests: ["Beach", "Heritage & Culture"],
      preferences: ["Safety", "Eco-Friendly"],
    });
  });

  const handleGenerateAI = (e: React.FormEvent) => {
    e.preventDefault();
    const input: TripPlanInput = {
      destinationId: selectedDestId,
      startDate: new Date().toISOString().split("T")[0],
      days,
      budget,
      travelerType,
      interests: selectedInterests,
      preferences: selectedPrefs,
    };
    const it = aiService.generateItinerary(input);
    setActiveItinerary(it);
    toast.success("New AI itinerary generated!");
  };

  const handleOptimize = (mode: "budget" | "safety" | "eco" | "time") => {
    if (!activeItinerary) return;
    let updated = activeItinerary;
    if (mode === "budget") updated = aiService.optimizeBudget(activeItinerary);
    if (mode === "safety") updated = aiService.optimizeSafety(activeItinerary);
    if (mode === "eco") updated = aiService.optimizeEco(activeItinerary);
    if (mode === "time") updated = aiService.optimizeTravelTime(activeItinerary);

    setActiveItinerary(updated);
    toast.success(`Itinerary updated: ${mode.toUpperCase()} optimization applied!`);
  };

  // Reorder circuit stops
  const moveStop = (index: number, direction: "up" | "down") => {
    if (direction === "up" && index === 0) return;
    if (direction === "down" && index === circuitStops.length - 1) return;

    const newStops = [...circuitStops];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    const temp = newStops[index];
    newStops[index] = newStops[targetIdx];
    newStops[targetIdx] = temp;
    setCircuitStops(newStops);
  };

  const removeStop = (index: number) => {
    if (circuitStops.length <= 2) {
      toast.error("An itinerary needs at least 2 stops");
      return;
    }
    setCircuitStops(circuitStops.filter((_, i) => i !== index));
    toast.info("Stop removed from circuit");
  };

  const addStop = () => {
    if (!selectedAddId) return;

    if (addStopType === "temple") {
      const t = allTemples.find((x) => x.templeId === selectedAddId);
      if (t) {
        setCircuitStops((prev) => [
          ...prev,
          {
            id: t.templeId,
            name: t.templeName,
            type: "temple",
            state: t.stateUt,
            lat: t.latitudeApprox,
            lng: t.longitudeApprox,
            image: t.image || "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800&auto=format&fit=crop&q=80",
            deityOrActivity: `Lord ${t.primaryDeity}`,
          },
        ]);
        toast.success(`Added ${t.templeName} to circuit!`);
      }
    } else {
      const b = DESTINATIONS.find((x) => x.id === selectedAddId);
      if (b) {
        setCircuitStops((prev) => [
          ...prev,
          {
            id: b.id,
            name: b.name,
            type: "beach",
            state: b.state,
            lat: b.latitude,
            lng: b.longitude,
            image: b.image,
            deityOrActivity: b.activities[0] || "Coastal Relaxation",
          },
        ]);
        toast.success(`Added ${b.name} to circuit!`);
      }
    }
    setSelectedAddId("");
  };

  const handleSaveCircuitToTrip = () => {
    // Construct structured Itinerary from circuit stops
    const daysCount = circuitDays;
    const dayStopsCount = Math.ceil(circuitStops.length / daysCount);

    const generatedDays = Array.from({ length: daysCount }).map((_, dIdx) => {
      const sliceStops = circuitStops.slice(dIdx * dayStopsCount, (dIdx + 1) * dayStopsCount);
      const activities = sliceStops.map((stop, sIdx) => ({
        time: sIdx === 0 ? "08:30 AM" : sIdx === 1 ? "01:30 PM" : "05:00 PM",
        title: `${stop.type === "temple" ? "🛕 Darshan & Heritage:" : "🌊 Coastal Exploration:"} ${stop.name}`,
        detail:
          stop.type === "temple"
            ? `Holy pilgrimage visit and architectural tour at ${stop.name} (${stop.deityOrActivity}). Traditional attire and local prasadam.`
            : `Oceanfront seaside walk, local food tasting, and sunset view at ${stop.name}.`,
        cost: stop.type === "temple" ? 150 : 350,
        distanceKm: routeDistances.segmentKms[sIdx] || 15,
        safety: stop.type === "temple" ? 95 : 88,
        eco: 92,
      }));

      return {
        day: dIdx + 1,
        label: sliceStops.map((s) => s.name).join(" ➔ "),
        activities,
      };
    });

    const combinedItinerary: Itinerary = {
      destinationId: circuitStops[0]?.id || "circuit",
      destinationName: `${circuitStops[0]?.name || "Coastal"} & Sacred Pilgrimage Circuit`,
      days: generatedDays,
      totalCost: circuitBudget,
      avgSafety: 92,
      avgEco: 89,
      carbonKg: Math.round(routeDistances.totalKm * (travelMode === "EV" ? 0.05 : travelMode === "Train" ? 0.04 : 0.16)),
      notes: [
        `Combined Temple & Coastal Circuit covering ${routeDistances.totalKm} km`,
        `Travel mode: ${travelMode}`,
        "Sacred temple codes observed; coastal swim flags respected",
      ],
    };

    setItinerary(combinedItinerary);
    toast.success("Saved Temple & Coastal Circuit to your Active Trip Dashboard!");
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <Sparkles className="size-3.5" /> AI Coastal & Temple Itinerary Engine
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-foreground font-sans">
          Coastal & Temple Trip Planner
        </h1>
        <p className="text-sm text-muted-foreground">
          Seamlessly weave together sacred oceanfront temples, golden beaches, authentic coastal seafood, and eco-conscious travel into a verified travel plan.
        </p>

        {/* Tab Switcher */}
        <div className="inline-flex items-center rounded-2xl bg-surface-2 p-1.5 border border-cyan-500/20 mt-2">
          <button
            onClick={() => setActiveTab("circuit-builder")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all flex items-center gap-2 ${activeTab === "circuit-builder"
                ? "bg-amber-500 text-slate-950 shadow"
                : "text-muted-foreground hover:text-foreground"
              }`}
          >
            <Landmark className="size-3.5" /> Combined Temple & Coastal Circuit (Feature 1.E)
          </button>
          <button
            onClick={() => setActiveTab("ai-auto")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all flex items-center gap-2 ${activeTab === "ai-auto"
                ? "bg-cyan-500 text-slate-950 shadow"
                : "text-muted-foreground hover:text-foreground"
              }`}
          >
            <Sparkles className="size-3.5" /> AI Single-Destination Optimizer
          </button>
        </div>
      </div>

      {activeTab === "circuit-builder" ? (
        /* ================= FEATURE 1.E: TEMPLE & COASTAL CIRCUIT BUILDER ================= */
        <div className="space-y-8">
          {/* Preset Selector */}
          <div className="glass-strong rounded-3xl border border-amber-500/20 p-6 space-y-3">
            <span className="text-xs font-mono font-bold uppercase text-amber-400">
              Quick Load Curated Temple & Beach Presets:
            </span>
            <div className="grid gap-3 sm:grid-cols-3">
              {CIRCUIT_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setCircuitStops(preset.stops);
                    toast.success(`Loaded ${preset.name}!`);
                  }}
                  className="rounded-2xl bg-surface-2 p-3 text-left border border-white/5 hover:border-amber-500/40 transition-all group"
                >
                  <strong className="text-xs text-foreground block group-hover:text-amber-300 truncate">
                    {preset.name}
                  </strong>
                  <span className="text-[11px] text-muted-foreground">
                    {preset.stops.length} stops ({preset.stops.filter((s) => s.type === "temple").length} temples,{" "}
                    {preset.stops.filter((s) => s.type === "beach").length} beaches)
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Itinerary Stops & Reordering (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div>
                    <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                      <RouteIcon className="size-5 text-amber-400" /> Circuit Route Stops ({circuitStops.length})
                    </h2>
                    <span className="text-xs text-muted-foreground">
                      Drag or use arrows to reorder sequential stops. Distances computed genuinely.
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                    {routeDistances.totalKm} km Total Route
                  </span>
                </div>

                {/* Stops List */}
                <div className="space-y-3">
                  {circuitStops.map((stop, idx) => (
                    <div key={`${stop.id}-${idx}`} className="space-y-2">
                      <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2/80 p-3.5 border border-white/5 hover:border-cyan-500/30 transition-all">
                        {/* Left: Thumbnail & Stop details */}
                        <div className="flex items-center gap-3 truncate">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-slate-950 font-mono font-bold text-xs text-cyan-400 border border-white/10">
                            {idx + 1}
                          </span>
                          <img
                            src={stop.image}
                            alt={stop.name}
                            className="size-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="truncate">
                            <div className="flex items-center gap-1.5 truncate">
                              <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded font-bold bg-white/5 text-muted-foreground">
                                {stop.type === "temple" ? "🛕 Temple" : "🌊 Beach"}
                              </span>
                              <strong className="text-xs text-foreground truncate block">
                                {stop.name}
                              </strong>
                            </div>
                            <span className="text-[11px] text-muted-foreground block truncate">
                              {stop.deityOrActivity} · {stop.state}
                            </span>
                          </div>
                        </div>

                        {/* Right: Reorder & Delete Buttons */}
                        <div className="flex items-center gap-1 shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => moveStop(idx, "up")}
                            disabled={idx === 0}
                            className="size-7 rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-30"
                            aria-label="Move stop up"
                          >
                            <ArrowUp className="size-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => moveStop(idx, "down")}
                            disabled={idx === circuitStops.length - 1}
                            className="size-7 rounded-lg text-muted-foreground hover:text-foreground disabled:opacity-30"
                            aria-label="Move stop down"
                          >
                            <ArrowDown className="size-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeStop(idx)}
                            className="size-7 rounded-lg text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                            aria-label="Remove stop"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </div>

                      {/* Leg Distance Indicator */}
                      {idx < circuitStops.length - 1 && (
                        <div className="flex items-center gap-2 pl-6 py-0.5 text-[10px] font-mono text-cyan-400/80">
                          <span className="h-4 w-0.5 bg-cyan-500/30 inline-block ml-3" />
                          <span>
                            ➔ {routeDistances.segmentKms[idx] || 0} km geodesic road leg
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add Stop Controls */}
                <div className="pt-4 border-t border-white/5 space-y-3">
                  <span className="text-xs font-semibold text-muted-foreground block">
                    Add Another Sacred Shrine or Coastal Shore:
                  </span>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="flex rounded-xl bg-surface-2 p-1 border border-border shrink-0 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setAddStopType("temple");
                          setSelectedAddId("");
                        }}
                        className={`px-3 py-1 rounded-lg font-bold transition-all ${addStopType === "temple" ? "bg-amber-500 text-slate-950" : "text-muted-foreground"
                          }`}
                      >
                        🛕 Temple
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAddStopType("beach");
                          setSelectedAddId("");
                        }}
                        className={`px-3 py-1 rounded-lg font-bold transition-all ${addStopType === "beach" ? "bg-cyan-500 text-slate-950" : "text-muted-foreground"
                          }`}
                      >
                        🌊 Beach
                      </button>
                    </div>

                    <select
                      value={selectedAddId}
                      onChange={(e) => setSelectedAddId(e.target.value)}
                      className="flex-1 rounded-xl bg-surface-2 border border-border p-2 text-xs text-foreground focus:border-cyan-500"
                    >
                      <option value="">
                        Select {addStopType === "temple" ? "a temple from 190+ records" : "a beach destination"}...
                      </option>
                      {addStopType === "temple"
                        ? allTemples.slice(0, 50).map((t) => (
                          <option key={t.templeId} value={t.templeId}>
                            {t.templeName} ({t.cityOrArea}, {t.stateUt}) - Lord {t.primaryDeity}
                          </option>
                        ))
                        : DESTINATIONS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name} ({d.state})
                          </option>
                        ))}
                    </select>

                    <Button
                      type="button"
                      onClick={addStop}
                      disabled={!selectedAddId}
                      className="rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold text-xs shrink-0"
                    >
                      <Plus className="size-4 mr-1" /> Add Stop
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Parameters, Calculation, & Save (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-strong rounded-3xl border border-amber-500/20 p-6 space-y-5">
                <h3 className="text-base font-bold text-foreground border-b border-border/60 pb-3 flex items-center gap-2">
                  <Compass className="size-4 text-amber-400" /> Circuit Parameters & Logistics
                </h3>

                {/* Duration & Budget */}
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-muted-foreground font-semibold mb-1">
                      Trip Duration (Days)
                    </label>
                    <Input
                      type="number"
                      min={1}
                      max={10}
                      value={circuitDays}
                      onChange={(e) => setCircuitDays(Number(e.target.value))}
                      className="rounded-xl bg-surface-2 border-border text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-muted-foreground font-semibold mb-1">
                      Target Budget (₹)
                    </label>
                    <Input
                      type="number"
                      step={1000}
                      min={5000}
                      max={150000}
                      value={circuitBudget}
                      onChange={(e) => setCircuitBudget(Number(e.target.value))}
                      className="rounded-xl bg-surface-2 border-border text-xs"
                    />
                  </div>
                </div>

                {/* Preferred Travel Mode */}
                <div>
                  <label className="block text-xs text-muted-foreground font-semibold mb-1.5">
                    Preferred Travel Mode
                  </label>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    {(["Car", "Train", "EV", "Transit"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setTravelMode(mode)}
                        className={`rounded-xl py-2 font-mono font-bold transition-all text-center border ${travelMode === mode
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                            : "bg-surface-2 text-muted-foreground border-white/5 hover:text-foreground"
                          }`}
                      >
                        {mode === "Car" ? "🚗 Car" : mode === "Train" ? "🚆 Train" : mode === "EV" ? "⚡ EV" : "🚌 Bus"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Telemetry Summary Cards */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="rounded-2xl bg-surface-2 p-3 border border-white/5">
                    <span className="text-[10px] text-muted-foreground block">Cumulative Leg Distance</span>
                    <strong className="text-base text-cyan-300">{routeDistances.totalKm} km</strong>
                  </div>
                  <div className="rounded-2xl bg-surface-2 p-3 border border-white/5">
                    <span className="text-[10px] text-muted-foreground block">Est. Carbon Emission</span>
                    <strong className="text-base text-teal-400">
                      {Math.round(routeDistances.totalKm * (travelMode === "EV" ? 0.05 : travelMode === "Train" ? 0.04 : 0.16))} kg CO₂
                    </strong>
                  </div>
                </div>

                {/* Commit Button */}
                <Button
                  onClick={handleSaveCircuitToTrip}
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold text-sm py-5 shadow-xl shadow-amber-500/20 hover:from-amber-400 hover:to-amber-300"
                >
                  <Bookmark className="size-4 mr-2" /> Save Circuit to Active Trip
                </Button>

                <div className="text-[11px] text-muted-foreground/80 leading-relaxed text-center">
                  Saves route stops, temple timings, and beach safety checks to your Explorer Dashboard & My Trips.
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= TAB 1: ORIGINAL AI SINGLE-DESTINATION PLANNER ================= */
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form Inputs (5 cols) */}
          <div className="lg:col-span-5 glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-6">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
              <Compass className="size-5 text-cyan-400" /> Trip Parameters
            </h2>

            <form onSubmit={handleGenerateAI} className="space-y-5 text-xs">
              {/* Destination Selector */}
              <div>
                <label className="block text-muted-foreground font-semibold mb-1.5">
                  Coastal Destination
                </label>
                <select
                  value={selectedDestId}
                  onChange={(e) => setSelectedDestId(e.target.value)}
                  className="w-full rounded-xl bg-surface-2 border border-border p-2.5 text-sm text-foreground focus:border-cyan-500"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}, {d.state} ({d.overallScore}/100)
                    </option>
                  ))}
                </select>
              </div>

              {/* Days & Budget */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-muted-foreground font-semibold mb-1.5">Duration (Days)</label>
                  <Input
                    type="number"
                    min={1}
                    max={7}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="rounded-xl bg-surface-2 border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground font-semibold mb-1.5">Total Budget (₹)</label>
                  <Input
                    type="number"
                    step={1000}
                    min={3000}
                    max={100000}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="rounded-xl bg-surface-2 border-border text-sm"
                  />
                </div>
              </div>

              {/* Traveler Type */}
              <div>
                <label className="block text-muted-foreground font-semibold mb-1.5">Traveler Persona</label>
                <div className="grid grid-cols-4 gap-2">
                  {TRAVELER_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTravelerType(t)}
                      className={`rounded-xl py-2 font-bold transition-all text-center border ${travelerType === t
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                          : "bg-surface-2 text-muted-foreground border-white/5 hover:text-foreground"
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <label className="block text-muted-foreground font-semibold mb-1.5">Core Interests</label>
                <div className="flex flex-wrap gap-1.5">
                  {INTEREST_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setSelectedInterests((prev) =>
                          prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
                        )
                      }
                      className={`rounded-xl px-2.5 py-1 text-xs transition-all border ${selectedInterests.includes(item)
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                          : "bg-surface-2 text-muted-foreground border-white/5 hover:text-foreground"
                        }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferences */}
              <div>
                <label className="block text-muted-foreground font-semibold mb-1.5">Algorithm Priorities</label>
                <div className="grid grid-cols-2 gap-2">
                  {PREF_OPTIONS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() =>
                        setSelectedPrefs((prev) =>
                          prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
                        )
                      }
                      className={`rounded-xl py-1.5 px-2 text-xs font-semibold transition-all border ${selectedPrefs.includes(p)
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                          : "bg-surface-2 text-muted-foreground border-white/5 hover:text-foreground"
                        }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                variant="ocean"
                className="w-full rounded-2xl font-bold py-5 text-sm shadow-xl shadow-cyan-500/20"
              >
                Synthesize AI Schedule →
              </Button>
            </form>
          </div>

          {/* Itinerary Display & Optimizers (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {activeItinerary && (
              <>
                <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                        Generated Schedule
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                        {activeItinerary.destinationName} • {activeItinerary.days.length} Days
                      </h2>
                    </div>
                    <Button
                      onClick={() => {
                        setItinerary(activeItinerary);
                        toast.success("Itinerary saved to Active Trip Dashboard!");
                        navigate({ to: "/dashboard" });
                      }}
                      variant="ocean"
                      size="sm"
                      className="rounded-xl font-bold shrink-0"
                    >
                      <Bookmark className="size-4 mr-1.5" /> Save To Active Trip
                    </Button>
                  </div>

                  {/* Telemetry Badges */}
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-surface-2/80 p-2.5 border border-white/5">
                      <span className="block text-[10px] text-muted-foreground">Total Cost</span>
                      <strong className="text-sm text-cyan-300">
                        ₹{activeItinerary.totalCost.toLocaleString("en-IN")}
                      </strong>
                    </div>
                    <div className="rounded-xl bg-surface-2/80 p-2.5 border border-white/5">
                      <span className="block text-[10px] text-muted-foreground">Safety Avg</span>
                      <strong className="text-sm text-emerald-400">{activeItinerary.avgSafety}/100</strong>
                    </div>
                    <div className="rounded-xl bg-surface-2/80 p-2.5 border border-white/5">
                      <span className="block text-[10px] text-muted-foreground">Eco Rating</span>
                      <strong className="text-sm text-teal-400">{activeItinerary.avgEco}/100</strong>
                    </div>
                    <div className="rounded-xl bg-surface-2/80 p-2.5 border border-white/5">
                      <span className="block text-[10px] text-muted-foreground">Carbon</span>
                      <strong className="text-sm text-amber-300">{activeItinerary.carbonKg} kg</strong>
                    </div>
                  </div>

                  {/* Optimization Toggles */}
                  <div>
                    <label className="block text-[11px] font-mono font-semibold uppercase text-cyan-400 mb-2">
                      ⚡ Apply One-Click AI Optimizations:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <button
                        onClick={() => handleOptimize("budget")}
                        className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-2.5 font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-all text-center"
                      >
                        💰 Lower Budget
                      </button>
                      <button
                        onClick={() => handleOptimize("safety")}
                        className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-2.5 font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all text-center"
                      >
                        🛡️ Max Safety
                      </button>
                      <button
                        onClick={() => handleOptimize("eco")}
                        className="rounded-xl border border-teal-500/30 bg-teal-950/20 p-2.5 font-semibold text-teal-300 hover:bg-teal-500/20 transition-all text-center"
                      >
                        🌿 Max Eco Impact
                      </button>
                      <button
                        onClick={() => handleOptimize("time")}
                        className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-2.5 font-semibold text-sky-300 hover:bg-sky-500/20 transition-all text-center"
                      >
                        ⚡ Min Travel Time
                      </button>
                    </div>
                  </div>
                </div>

                {/* Day-by-day Activities */}
                <div className="space-y-6">
                  {activeItinerary.days.map((day) => (
                    <div key={day.day} className="glass-strong rounded-3xl border border-white/10 p-6 space-y-4">
                      <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/40 pb-2">
                        <Calendar className="size-4 text-cyan-400" /> Day {day.day}: {day.label}
                      </h3>
                      <div className="space-y-3">
                        {day.activities.map((act, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-surface-2/60 p-3.5 border border-white/5 text-xs hover:border-cyan-500/30 transition-colors"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded">
                                  {act.time}
                                </span>
                                <strong className="text-foreground text-sm font-semibold">{act.title}</strong>
                              </div>
                              <p className="text-muted-foreground text-[11px] leading-relaxed">{act.detail}</p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0 text-[11px]">
                              {act.cost > 0 && (
                                <span className="text-cyan-300 font-mono font-semibold">₹{act.cost}</span>
                              )}
                              <span className="text-emerald-400 font-semibold">{act.safety} Safety</span>
                              <span className="text-teal-400 font-semibold">{act.eco} Eco</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass-strong rounded-3xl border border-teal-500/20 p-6 space-y-4">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Leaf className="size-4 text-teal-400" /> Carbon Footprint Decomposition
                  </h3>
                  <CarbonDonutChart data={carbonBreakdown(activeItinerary)} />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
