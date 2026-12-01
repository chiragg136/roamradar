import { useState, useEffect, useMemo } from "react";
import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  BadgePercent,
  Bus,
  CheckCircle2,
  Clock,
  Compass,
  CreditCard,
  Download,
  ExternalLink,
  Footprints,
  HelpCircle,
  Info,
  Layers,
  Leaf,
  Lightbulb,
  MapPin,
  Navigation,
  QrCode,
  RefreshCw,
  Route as RouteIcon,
  Share2,
  ShieldCheck,
  Ship,
  Sparkles,
  Train,
  TrendingDown,
  Waves,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  multimodalService,
  MULTIMODAL_PRESETS,
  COASTAL_TRANSIT_HUBS,
} from "@/services/multimodalService";
import { useRoam } from "@/hooks/useRoam";
import type {
  MultimodalCategory,
  MultimodalJourney,
  MultimodalLeg,
  TransportMode,
} from "@/types/multimodal";
import { toast } from "sonner";

export const Route = createFileRoute("/multimodal")({
  head: () => ({
    meta: [
      { title: "Smart Multimodal Route & Cost Optimizer | RoamRadar" },
      {
        name: "description",
        content:
          "Intelligently combine coastal cabs, state buses, local rail, public water ferries, and walking shortcuts to travel at the lowest practical cost and bypass highway bottlenecks.",
      },
    ],
  }),
  component: MultimodalOptimizerPage,
});

function getModeIcon(mode: TransportMode) {
  switch (mode) {
    case "walk":
      return <Footprints className="size-4 text-cyan-400" />;
    case "ferry":
      return <Ship className="size-4 text-sky-400" />;
    case "train":
      return <Train className="size-4 text-amber-400" />;
    case "bus":
      return <Bus className="size-4 text-emerald-400" />;
    case "shared_auto":
      return <Zap className="size-4 text-teal-400" />;
    case "cab":
    default:
      return <Navigation className="size-4 text-purple-400" />;
  }
}

function getModeBadgeClass(mode: TransportMode) {
  switch (mode) {
    case "walk":
      return "bg-cyan-500/10 text-cyan-300 border-cyan-500/20";
    case "ferry":
      return "bg-sky-500/10 text-sky-300 border-sky-500/20";
    case "train":
      return "bg-amber-500/10 text-amber-300 border-amber-500/20";
    case "bus":
      return "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
    case "shared_auto":
      return "bg-teal-500/10 text-teal-300 border-teal-500/20";
    case "cab":
    default:
      return "bg-purple-500/10 text-purple-300 border-purple-500/20";
  }
}

function getPolylineColor(mode: TransportMode) {
  switch (mode) {
    case "walk":
      return "#22d3ee"; // cyan
    case "ferry":
      return "#38bdf8"; // sky blue
    case "train":
      return "#f59e0b"; // amber
    case "bus":
      return "#10b981"; // emerald
    case "shared_auto":
      return "#14b8a6"; // teal
    case "cab":
    default:
      return "#a855f7"; // purple
  }
}

function MultimodalOptimizerPage() {
  const { setItinerary, addXpAndPoints, user } = useRoam();
  const navigate = useNavigate();

  // State
  const [selectedPresetId, setSelectedPresetId] = useState<string>("preset-mumbai-alibaug");
  const [originInput, setOriginInput] = useState<string>("Gateway of India, Colaba, Mumbai");
  const [destInput, setDestInput] = useState<string>("Alibaug & Kihim Beach");
  const [trafficCondition, setTrafficCondition] = useState<"normal" | "peak" | "monsoon">("normal");
  const [activeCategory, setActiveCategory] = useState<MultimodalCategory>("lowest-cost");
  const [passModalOpen, setPassModalOpen] = useState(false);

  // Dynamic Leaflet map state for SSR safe rendering
  const [MapContainer, setMapContainer] = useState<any>(null);
  const [TileLayer, setTileLayer] = useState<any>(null);
  const [Marker, setMarker] = useState<any>(null);
  const [Popup, setPopup] = useState<any>(null);
  const [Polyline, setPolyline] = useState<any>(null);
  const [L, setL] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([import("leaflet"), import("react-leaflet")]).then(([leaflet, reactLeaflet]) => {
      if (!mounted) return;
      setL(leaflet.default);
      setMapContainer(() => reactLeaflet.MapContainer);
      setTileLayer(() => reactLeaflet.TileLayer);
      setMarker(() => reactLeaflet.Marker);
      setPopup(() => reactLeaflet.Popup);
      setPolyline(() => reactLeaflet.Polyline);

      const DefaultIcon = leaflet.default.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
      });
      leaflet.default.Marker.prototype.options.icon = DefaultIcon;
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Compute optimized routes
  const optimizationResult = useMemo(() => {
    return multimodalService.optimizeRoute({
      origin: originInput,
      destination: destInput,
      trafficCondition,
    });
  }, [originInput, destInput, trafficCondition]);

  const { directCab, routes, smartSavingsNotice, presetMatch } = optimizationResult;

  // Selected route option
  const activeRoute = useMemo(() => {
    return routes.find((r) => r.category === activeCategory) ?? routes[0] ?? null;
  }, [routes, activeCategory]);

  const handleSelectPreset = (presetId: string) => {
    const preset = multimodalService.getPresetById(presetId);
    if (!preset) return;
    setSelectedPresetId(presetId);
    setOriginInput(preset.origin);
    setDestInput(preset.destination);
    setActiveCategory(preset.routes[0]?.category ?? "lowest-cost");
    toast.success(`Loaded corridor: ${preset.title}`);
  };

  const handleSwap = () => {
    const prevO = originInput;
    setOriginInput(destInput);
    setDestInput(prevO);
    toast.info("Swapped starting point and destination");
  };

  const handleSaveToItinerary = () => {
    if (!activeRoute) return;

    // Convert multimodal route into RoamRadar Itinerary
    const activities = activeRoute.legs.map((leg, idx) => ({
      time: `Leg ${idx + 1} (${leg.durationMinutes}m)`,
      title: leg.modeTitle,
      detail: `${leg.instructions} • Cost: ₹${leg.fareInr} • ${leg.distanceKm} km`,
      cost: leg.fareInr,
      distanceKm: leg.distanceKm,
      safety: 95,
      eco: 92,
    }));

    setItinerary({
      destinationId: destInput.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      destinationName: `${originInput} ➔ ${destInput} (Multimodal Route)`,
      days: [
        {
          day: 1,
          label: `Multimodal Journey (${activeRoute.categoryLabel})`,
          activities,
        },
      ],
      totalCost: activeRoute.totalFareInr,
      avgSafety: 95,
      avgEco: 94,
      carbonKg: activeRoute.carbonKg,
      notes: [
        `Chosen Strategy: ${activeRoute.categoryLabel}`,
        `Savings vs Cab: ₹${activeRoute.savingsVsDirectCab.savedInr} (${activeRoute.savingsVsDirectCab.percentageSaved}%)`,
        activeRoute.smartWalkingRecommendation?.description ?? "Followed smart coastal multimodal transit.",
      ],
    });

    addXpAndPoints(180, 120, "Multimodal Smart Traveler", "Saved route with 80%+ lower travel cost");
    toast.success("Multimodal route saved to My Trips! (+180 XP & +120 RoamPoints earned) 🎉");
  };

  // Center of map calculation based on legs
  const mapCenter: [number, number] = useMemo(() => {
    if (!activeRoute || activeRoute.legs.length === 0) return [18.922, 72.8347];
    const first = activeRoute.legs[0]?.fromCoords ?? [18.922, 72.8347];
    const last = activeRoute.legs[activeRoute.legs.length - 1]?.toCoords ?? [18.7985, 72.8712];
    return [(first[0] + last[0]) / 2, (first[1] + last[1]) / 2];
  }, [activeRoute]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-1.5 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20 shadow-sm">
          <RouteIcon className="size-4 text-cyan-400" /> Novel Coastal Mobility Feature
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight">
          Smart Multimodal Route & Cost Optimizer
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Reach coastal destinations at the lowest practical cost. Instead of an expensive end-to-end cab,
          our algorithm intelligently combines public water ferries, local railway, state coastal buses,
          and smart walking shortcuts to slash travel expenses by up to 90%.
        </p>
      </div>

      {/* Preset Corridors Quick Selector */}
      <div className="glass-strong rounded-3xl border border-white/10 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-cyan-400" /> Popular Coastal Corridors with Multimodal Jetties & Rail
          </span>
          <span className="text-[11px] text-muted-foreground font-mono">
            {MULTIMODAL_PRESETS.length} Curated Networks
          </span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {MULTIMODAL_PRESETS.map((preset) => {
            const isSel = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset.id)}
                className={`rounded-2xl px-3.5 py-2 text-xs font-semibold transition-all border text-left flex items-center gap-2 ${
                  isSel
                    ? "bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-300 border-cyan-500/40 shadow-md shadow-cyan-500/10"
                    : "bg-surface-2/60 text-muted-foreground border-white/5 hover:border-cyan-500/20 hover:text-foreground"
                }`}
              >
                <span>{preset.state === "Maharashtra" ? "⛴️" : preset.state === "Kerala" ? "⚡" : preset.state === "Goa" ? "🌴" : "🛕"}</span>
                <div>
                  <span className="block leading-tight font-bold">{preset.title}</span>
                  <span className="text-[10px] text-muted-foreground block font-normal">{preset.tagline.slice(0, 52)}...</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Origin & Destination Interactive Input Box */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 sm:p-8 space-y-6 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/30 shadow-2xl">
        <div className="grid gap-4 md:grid-cols-12 items-center">
          {/* Origin Input */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="text-xs font-mono font-semibold text-muted-foreground flex items-center gap-1.5">
              <MapPin className="size-3.5 text-cyan-400" /> Starting Point (Station, Airport, City)
            </label>
            <div className="relative">
              <Input
                value={originInput}
                onChange={(e) => setOriginInput(e.target.value)}
                placeholder="Enter starting location or transit hub..."
                className="rounded-2xl bg-surface-2/90 border-white/10 text-sm pl-4 pr-10 text-foreground font-medium h-12"
              />
              <button
                onClick={() => setOriginInput("Gateway of India, Mumbai")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-400 hover:text-cyan-300"
                title="Use Gateway of India"
              >
                Pier 1
              </button>
            </div>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-2 flex justify-center pt-4 md:pt-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handleSwap}
              className="size-11 rounded-full border-cyan-500/30 bg-surface-2 text-cyan-300 hover:bg-cyan-500/20 hover:scale-105 transition-all shadow-lg"
              title="Swap origin and destination"
            >
              <ArrowLeftRight className="size-4" />
            </Button>
          </div>

          {/* Destination Input */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="text-xs font-mono font-semibold text-muted-foreground flex items-center gap-1.5">
              <Navigation className="size-3.5 text-teal-400" /> Destination (Beach, Coastal Shrine, Island)
            </label>
            <div className="relative">
              <Input
                value={destInput}
                onChange={(e) => setDestInput(e.target.value)}
                placeholder="Enter destination beach or temple..."
                className="rounded-2xl bg-surface-2/90 border-white/10 text-sm pl-4 pr-10 text-foreground font-medium h-12"
              />
              <button
                onClick={() => setDestInput("Alibaug & Kihim Beach")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-teal-400 hover:text-teal-300"
                title="Use Alibaug"
              >
                Alibaug
              </button>
            </div>
          </div>
        </div>

        {/* Real-time Condition Modifiers */}
        <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono text-muted-foreground">Traffic & Sea Condition:</span>
            <div className="flex items-center gap-1.5">
              {[
                { key: "normal", label: "🟢 Normal Traffic" },
                { key: "peak", label: "🔴 Peak Cab Surge (+35%)" },
                { key: "monsoon", label: "🌊 High Tide Advisory" },
              ].map((c) => (
                <button
                  key={c.key}
                  onClick={() => setTrafficCondition(c.key as any)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all border ${
                    trafficCondition === c.key
                      ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                      : "bg-surface-2 text-muted-foreground border-white/5 hover:text-foreground"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              ⚡ Live Multimodal Engine Active
            </span>
          </div>
        </div>
      </div>

      {/* Smart Walk-to-Save Novelty Insight Banner */}
      {activeRoute?.smartWalkingRecommendation && (
        <div className="glass-strong rounded-3xl border border-amber-500/40 p-5 bg-gradient-to-r from-amber-950/20 via-slate-900 to-amber-950/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
              <Lightbulb className="size-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  Novel Smart Walk-to-Save Recommendation
                </span>
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-mono font-bold text-amber-300 border border-amber-500/30">
                  Save ₹{activeRoute.smartWalkingRecommendation.savingsInr}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {activeRoute.smartWalkingRecommendation.description}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2 text-xs font-mono text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">
            <Footprints className="size-3.5" />
            <span>{activeRoute.smartWalkingRecommendation.walkDistanceMeters}m ({activeRoute.smartWalkingRecommendation.walkMinutes} mins)</span>
          </div>
        </div>
      )}

      {/* Strategy Comparison Tabs */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Layers className="size-5 text-cyan-400" /> Compared Journey Combinations
          </h2>
          <span className="text-xs font-mono text-muted-foreground">
            Click an option below to inspect the visual step-by-step transit timeline
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((r) => {
            const isSel = activeRoute?.id === r.id;
            return (
              <div
                key={r.id}
                onClick={() => setActiveCategory(r.category)}
                className={`cursor-pointer glass-strong rounded-3xl p-5 border transition-all duration-300 relative space-y-4 ${
                  isSel
                    ? "border-cyan-500/50 bg-gradient-to-b from-cyan-950/30 to-slate-900 shadow-xl shadow-cyan-500/10 ring-1 ring-cyan-500/30"
                    : "border-white/10 hover:border-cyan-500/30 hover:bg-surface-2/60"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold border ${r.badgeColor}`}>
                      <BadgePercent className="size-3" /> {r.badgeText}
                    </span>
                    <h3 className="text-base font-bold text-foreground mt-2">{r.categoryLabel}</h3>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-foreground">₹{r.totalFareInr}</span>
                    <span className="block text-[10px] font-mono text-muted-foreground">Total Fare</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {r.summary}
                </p>

                {/* Metrics Pill Grid */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center text-xs">
                  <div className="rounded-xl bg-surface-2 p-2">
                    <span className="text-[10px] font-mono text-muted-foreground block">Duration</span>
                    <span className="font-bold text-foreground flex items-center justify-center gap-1">
                      <Clock className="size-3 text-cyan-400" /> {r.totalDurationMinutes}m
                    </span>
                  </div>

                  <div className="rounded-xl bg-surface-2 p-2">
                    <span className="text-[10px] font-mono text-muted-foreground block">Walking</span>
                    <span className="font-bold text-foreground flex items-center justify-center gap-1">
                      <Footprints className="size-3 text-teal-400" /> {r.walkingDistanceKm}km
                    </span>
                  </div>

                  <div className="rounded-xl bg-surface-2 p-2">
                    <span className="text-[10px] font-mono text-muted-foreground block">Transfers</span>
                    <span className="font-bold text-foreground">
                      {r.transfersCount === 0 ? "Direct" : `${r.transfersCount} change`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400 pt-1">
                  <span>Saves ₹{r.savingsVsDirectCab.savedInr} vs Cab</span>
                  <span>{r.savingsVsDirectCab.percentageSaved}% Less Cost</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Selected Route Details & Direct Cab Comparison Matrix */}
      {activeRoute && (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Side: Stepper & Step Breakdown (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Active Route Header Bar */}
            <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-mono font-bold border ${activeRoute.badgeColor}`}>
                      {activeRoute.badgeText}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      Convenience Score: {activeRoute.convenienceScore}/100
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground mt-1">
                    {activeRoute.categoryLabel}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {activeRoute.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ocean"
                    size="sm"
                    onClick={() => setPassModalOpen(true)}
                    className="rounded-xl font-bold text-xs"
                  >
                    <QrCode className="size-3.5 mr-1.5" /> Digital Transit Pass
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSaveToItinerary}
                    className="rounded-xl text-xs border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10"
                  >
                    <Bookmark className="size-3.5 mr-1.5" /> Save to Trips
                  </Button>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeRoute.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg bg-surface-2 px-2.5 py-1 text-[10px] font-mono text-muted-foreground border border-white/5"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Transit Stepper Timeline */}
            <div className="glass-strong rounded-3xl border border-white/10 p-6 space-y-6">
              <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <RouteIcon className="size-4 text-cyan-400" /> Step-by-Step Multimodal Transit Timeline
              </h4>

              <div className="relative pl-6 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-teal-400 before:to-purple-400">
                {activeRoute.legs.map((leg, idx) => (
                  <div key={leg.id} className="relative group">
                    {/* Circle Node on Timeline */}
                    <div className="absolute -left-6 top-0 flex size-6 items-center justify-center rounded-full bg-slate-950 border-2 border-cyan-400 text-cyan-300 shadow-md">
                      <span className="text-[10px] font-mono font-bold">{idx + 1}</span>
                    </div>

                    <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-3 transition-all group-hover:border-cyan-500/30">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border ${getModeBadgeClass(leg.mode)}`}>
                            {getModeIcon(leg.mode)}
                            <span className="capitalize">{leg.mode.replace("_", " ")}</span>
                          </span>
                          <span className="text-xs font-bold text-foreground">
                            {leg.modeTitle}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-xs font-mono">
                          <span className="text-muted-foreground">{leg.durationMinutes} mins</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground">{leg.distanceKm} km</span>
                          <span className="text-muted-foreground">•</span>
                          <strong className="text-emerald-400 font-bold">
                            {leg.fareInr === 0 ? "FREE (₹0)" : `₹${leg.fareInr}`}
                          </strong>
                        </div>
                      </div>

                      {/* Carrier & Route info */}
                      {leg.carrierOrProvider && (
                        <div className="flex items-center gap-2 text-[11px] text-cyan-300 font-mono">
                          <Compass className="size-3" />
                          <span>Operator: {leg.carrierOrProvider}</span>
                          {leg.frequencyOrSchedule && (
                            <>
                              <span className="text-muted-foreground">•</span>
                              <span className="text-muted-foreground">{leg.frequencyOrSchedule}</span>
                            </>
                          )}
                        </div>
                      )}

                      {/* Instructions */}
                      <p className="text-xs text-muted-foreground leading-relaxed bg-surface-2/60 p-2.5 rounded-xl border border-white/5">
                        {leg.instructions}
                      </p>

                      {/* Walk savings notification */}
                      {leg.walkSavedNotice && (
                        <div className="flex items-center gap-2 text-[11px] text-amber-300 font-mono bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                          <Lightbulb className="size-3 text-amber-400" />
                          <span>{leg.walkSavedNotice}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Direct Cab vs Multimodal Matrix & Leaflet Map (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Side-by-Side Savings Matrix Box */}
            <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 space-y-5 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950/20 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <TrendingDown className="size-4 text-cyan-400" /> Direct Cab vs Multimodal Savings Matrix
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  {activeRoute.savingsVsDirectCab.percentageSaved}% Cheaper
                </span>
              </div>

              {/* Matrix Rows */}
              <div className="space-y-3 text-xs">
                {/* Total Fare Row */}
                <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-surface-2 border border-white/5">
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground block">Conventional Single Cab</span>
                    <span className="text-lg font-bold text-rose-400 line-through">₹{directCab.fareInr}</span>
                    <span className="text-[10px] text-muted-foreground block">{directCab.provider}</span>
                  </div>
                  <div className="border-l border-white/10 pl-3">
                    <span className="text-[10px] font-mono text-cyan-400 block">Multimodal Optimized</span>
                    <span className="text-2xl font-black text-emerald-400">₹{activeRoute.totalFareInr}</span>
                    <span className="text-[10px] font-mono text-emerald-300 block font-bold">
                      Save ₹{activeRoute.savingsVsDirectCab.savedInr} in your pocket
                    </span>
                  </div>
                </div>

                {/* Duration Row */}
                <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-surface-2 border border-white/5">
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground block">Cab Driving Time</span>
                    <span className="font-bold text-foreground">{directCab.durationMinutes} mins</span>
                    <span className="text-[10px] text-muted-foreground block">
                      {directCab.surgeActive ? "Delayed by peak traffic" : "Via highway"}
                    </span>
                  </div>
                  <div className="border-l border-white/10 pl-3">
                    <span className="text-[10px] font-mono text-cyan-400 block">Multimodal Journey Time</span>
                    <span className="font-bold text-foreground">{activeRoute.totalDurationMinutes} mins</span>
                    <span className="text-[10px] font-mono text-muted-foreground block">
                      {activeRoute.savingsVsDirectCab.timeDiffMinutes <= 0
                        ? `⚡ ${Math.abs(activeRoute.savingsVsDirectCab.timeDiffMinutes)} mins FASTER than cab!`
                        : `Only +${activeRoute.savingsVsDirectCab.timeDiffMinutes} mins difference`}
                    </span>
                  </div>
                </div>

                {/* Carbon Footprint Row */}
                <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-surface-2 border border-white/5">
                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground block">Cab Tailpipe Carbon</span>
                    <span className="font-bold text-rose-400">{directCab.carbonKg} kg CO2</span>
                  </div>
                  <div className="border-l border-white/10 pl-3">
                    <span className="text-[10px] font-mono text-cyan-400 block">Multimodal Eco Carbon</span>
                    <span className="font-bold text-teal-300">{activeRoute.carbonKg} kg CO2</span>
                    <span className="text-[10px] font-mono text-teal-400 block">
                      85%+ lower carbon footprint 🌱
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Insight Notice */}
              <p className="text-[11px] text-muted-foreground leading-relaxed italic bg-cyan-950/20 p-3 rounded-xl border border-cyan-500/20">
                "{smartSavingsNotice}"
              </p>
            </div>

            {/* Interactive Leaflet Transit Map */}
            <div className="glass-strong rounded-3xl border border-white/10 p-5 space-y-3 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Navigation className="size-3.5 text-cyan-400" /> Interactive Multimodal GIS Route
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {activeRoute.legs.length} Segments
                </span>
              </div>

              {/* Mode Color Legend */}
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-muted-foreground pb-1">
                <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-cyan-400 inline-block" /> Walk</span>
                <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-sky-400 inline-block" /> Ferry / Water</span>
                <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-amber-400 inline-block" /> Rail</span>
                <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-emerald-400 inline-block" /> Bus</span>
                <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-purple-400 inline-block" /> Cab / Auto</span>
              </div>

              <div className="h-72 w-full rounded-2xl overflow-hidden border border-white/10 relative">
                {MapContainer && TileLayer && Marker && Polyline ? (
                  <MapContainer
                    center={mapCenter}
                    zoom={10}
                    style={{ height: "100%", width: "100%" }}
                    scrollWheelZoom={false}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* Origin Marker */}
                    <Marker position={activeRoute.legs[0]?.fromCoords ?? [18.922, 72.8347]}>
                      <Popup>
                        <strong>Origin:</strong> {activeRoute.legs[0]?.fromName}
                      </Popup>
                    </Marker>

                    {/* Destination Marker */}
                    <Marker position={activeRoute.legs[activeRoute.legs.length - 1]?.toCoords ?? [18.7985, 72.8712]}>
                      <Popup>
                        <strong>Destination:</strong> {activeRoute.legs[activeRoute.legs.length - 1]?.toName}
                      </Popup>
                    </Marker>

                    {/* Colored Polyline for each multimodal leg */}
                    {activeRoute.legs.map((leg) => (
                      <Polyline
                        key={leg.id}
                        positions={[leg.fromCoords, leg.toCoords]}
                        color={getPolylineColor(leg.mode)}
                        weight={leg.mode === "walk" ? 3 : 5}
                        dashArray={leg.mode === "walk" ? "6, 6" : undefined}
                      />
                    ))}
                  </MapContainer>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-surface-2 text-xs text-muted-foreground font-mono">
                    <RefreshCw className="size-4 animate-spin mr-2" /> Initializing GIS Multimodal Layer...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Digital QR Transit Pass Modal */}
      {passModalOpen && activeRoute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="glass-strong rounded-3xl border border-cyan-500/40 p-6 sm:p-8 max-w-md w-full space-y-6 shadow-2xl relative bg-gradient-to-b from-slate-950 via-slate-900 to-cyan-950/40">
            <button
              onClick={() => setPassModalOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:text-foreground hover:bg-surface-2"
            >
              <X className="size-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/30">
                <QrCode className="size-3.5" /> Unified Coastal Transit Pass
              </div>
              <h3 className="text-xl font-extrabold text-foreground">
                Digital Boarding Pass
              </h3>
              <p className="text-xs text-muted-foreground">
                Single unified QR code valid across all public ferries, buses, and local rail segments for this route.
              </p>
            </div>

            {/* Pass Body */}
            <div className="rounded-2xl bg-surface-2 p-5 border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-muted-foreground block">PASSENGER</span>
                  <strong className="text-foreground">{user?.name ?? "Coastal Explorer"}</strong>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-muted-foreground block">PASS ID</span>
                  <span className="font-mono text-cyan-400 font-bold">RR-MULTI-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
              </div>

              {/* Simulated QR Code Canvas */}
              <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-inner space-y-2">
                <div className="size-40 border-4 border-slate-950 p-2 flex items-center justify-center bg-white">
                  <svg className="size-full text-slate-950" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="0" y="0" width="30" height="30" />
                    <rect x="5" y="5" width="20" height="20" fill="white" />
                    <rect x="9" y="9" width="12" height="12" />
                    <rect x="70" y="0" width="30" height="30" />
                    <rect x="75" y="5" width="20" height="20" fill="white" />
                    <rect x="79" y="9" width="12" height="12" />
                    <rect x="0" y="70" width="30" height="30" />
                    <rect x="5" y="75" width="20" height="20" fill="white" />
                    <rect x="9" y="79" width="12" height="12" />
                    <rect x="40" y="10" width="15" height="15" />
                    <rect x="45" y="35" width="20" height="10" />
                    <rect x="35" y="55" width="10" height="20" />
                    <rect x="55" y="60" width="25" height="25" />
                    <rect x="65" y="70" width="8" height="8" fill="white" />
                  </svg>
                </div>
                <span className="text-[10px] font-mono text-slate-600 font-bold">TAP AT METRO / JETTY TURNSTILE</span>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <div>
                  <span className="text-[10px] font-mono text-muted-foreground block">TOTAL FARE</span>
                  <span className="text-lg font-black text-emerald-400">₹{activeRoute.totalFareInr}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-muted-foreground block">VALIDITY</span>
                  <span className="font-mono text-foreground font-semibold">Today (Until 23:59)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="ocean"
                className="w-full font-bold rounded-xl text-xs"
                onClick={() => {
                  toast.success("Pass downloaded to your device wallet!");
                  setPassModalOpen(false);
                }}
              >
                <Download className="size-4 mr-2" /> Download Offline Pass
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Bookmark({ className }: { className?: string }) {
  return <Sparkles className={className} />;
}
