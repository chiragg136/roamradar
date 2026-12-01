import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Compass,
  Leaf,
  MapPin,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Users,
  Waves,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Zap,
  Globe,
  Award,
  Store,
  BadgeCheck,
  CheckCircle2,
  Landmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { Counter } from "@/components/ui-kit/Counter";
import { DemoBadge } from "@/components/ui-kit/states";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";
import { aiService } from "@/services/aiService";
import { oceanSafetyService } from "@/services/oceanSafetyService";
import { crowdService } from "@/services/crowdService";
import { weightsForPreferences } from "@/services/scoring";
import type { PreferenceKey } from "@/types";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

const PREFERENCE_OPTIONS: PreferenceKey[] = [
  "Safety",
  "Low Crowd",
  "Budget",
  "Eco-Friendly",
];

function IndexPage() {
  const navigate = useNavigate();
  const { preferences, setPreferences, favorites, toggleFavorite } = useRoam();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "hidden" | "family" | "eco">("all");

  const alerts = oceanSafetyService.getAlerts(DESTINATIONS);
  const currentWeights = weightsForPreferences(preferences);

  // Compute live rescored destinations based on current preference weights
  const rankedDestinations = DESTINATIONS.map((d) => {
    const { total } = aiService.calculateSuitability(d, currentWeights);
    return { ...d, dynamicScore: total };
  }).sort((a, b) => b.dynamicScore - a.dynamicScore);

  const filteredDestinations = rankedDestinations.filter((d) => {
    if (activeTab === "hidden") return d.isHidden;
    if (activeTab === "family") return d.isFamilyFriendly;
    if (activeTab === "eco") return d.ecoScore >= 88;
    return true;
  });

  const topPick = rankedDestinations[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: "/explore" });
    }
  };

  const togglePref = (p: PreferenceKey) => {
    if (preferences.includes(p)) {
      if (preferences.length > 1) {
        setPreferences(preferences.filter((x) => x !== p));
      }
    } else {
      setPreferences([...preferences, p]);
    }
  };

  return (
    <div className="relative min-h-screen space-y-20 pb-20">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-full max-w-7xl -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-600/15 via-teal-500/10 to-blue-600/10 blur-3xl" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 md:pt-14">
        <div className="flex flex-col items-center text-center space-y-6">
          <DemoBadge label="⚡ Live Coastal Suitability Model v2.0 • 35 Beaches Monitored" />

          <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Explore Better. Travel Safer. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
              Leave a Positive Impact.
            </span>
          </h1>

          <p className="max-w-2xl text-base text-muted-foreground sm:text-xl">
            RoamRadar synthesizes ocean wave safety, live crowd density, weather forecasts, hidden gems & eco-impact into a unified intelligence ecosystem.
          </p>

          {/* Quick Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="glass-strong relative flex w-full max-w-2xl items-center rounded-2xl p-2 shadow-2xl border border-cyan-500/20"
          >
            <Search className="ml-3 size-5 text-cyan-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search beaches, states (e.g. Goa, Kerala), GI crafts, or 'quiet cove'..."
              className="border-0 bg-transparent text-sm sm:text-base focus-visible:ring-0 placeholder:text-muted-foreground/70"
            />
            <Button type="submit" variant="ocean" size="lg" className="rounded-xl font-semibold shrink-0">
              Explore Map <ArrowRight className="ml-2 size-4" />
            </Button>
          </form>

          {/* Key Metrics Stats Ticker */}
          <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4 lg:gap-8 max-w-4xl w-full">
            <div className="glass rounded-xl p-4 text-center border border-white/5">
              <div className="flex justify-center items-center gap-1.5 text-cyan-400 font-bold text-2xl">
                <Counter value={35} />+
              </div>
              <p className="text-xs text-muted-foreground mt-1">Coasts Monitored</p>
            </div>
            <div className="glass rounded-xl p-4 text-center border border-white/5">
              <div className="flex justify-center items-center gap-1.5 text-teal-400 font-bold text-2xl">
                <Counter value={98} />%
              </div>
              <p className="text-xs text-muted-foreground mt-1">Safety Accuracy</p>
            </div>
            <div className="glass rounded-xl p-4 text-center border border-white/5">
              <div className="flex justify-center items-center gap-1.5 text-sky-400 font-bold text-2xl">
                <Counter value={12} />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Coastal States & UTs</p>
            </div>
            <div className="glass rounded-xl p-4 text-center border border-white/5">
              <div className="flex justify-center items-center gap-1.5 text-emerald-400 font-bold text-2xl">
                <Counter value={1240} />
              </div>
              <p className="text-xs text-muted-foreground mt-1">RoamPoints Logged</p>
            </div>
          </div>
        </div>
      </section>

      {/* REAL-TIME DATA DASHBOARD: LIVE COASTAL CONDITIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex size-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  LIVE COASTAL CONDITIONS
                </span>
                <span className="rounded bg-surface-2 px-2 py-0.5 text-[10px] font-mono text-muted-foreground">
                  DEMO DATA • Updated 2 mins ago
                </span>
              </div>
              <h2 className="text-2xl font-bold text-foreground mt-1">
                Real-Time Coastal Telemetry Feed
              </h2>
            </div>
            <Button asChild variant="outline" size="sm" className="text-xs border-cyan-500/30 text-cyan-300">
              <Link to="/safety">Open Full Safety Radar →</Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Goa Coast</span>
                <span className="text-xs font-bold text-emerald-400">🟢 Safe Status</span>
              </div>
              <strong className="text-lg font-bold text-foreground block">Baga & Agonda</strong>
              <div className="text-[11px] text-muted-foreground space-y-1">
                <p>Wave Risk: Low (0.6m)</p>
                <p>Crowd Density: 54%</p>
                <p>Wind: 14 km/h • Temp: 31°C</p>
              </div>
            </div>

            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Kerala Cliff</span>
                <span className="text-xs font-bold text-emerald-400">🟢 Safe Status</span>
              </div>
              <strong className="text-lg font-bold text-foreground block">Varkala & Kovalam</strong>
              <div className="text-[11px] text-muted-foreground space-y-1">
                <p>Wave Risk: Moderate (1.2m)</p>
                <p>Crowd Density: 38%</p>
                <p>Wind: 15 km/h • Temp: 30°C</p>
              </div>
            </div>

            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Odisha Coast</span>
                <span className="text-xs font-bold text-caution">🔴 Elevated Wave Risk</span>
              </div>
              <strong className="text-lg font-bold text-foreground block">Puri Beach</strong>
              <div className="text-[11px] text-muted-foreground space-y-1">
                <p>Wave Risk: High (2.4m)</p>
                <p>Crowd Density: 72%</p>
                <p>Wind: 22 km/h • Temp: 32°C</p>
              </div>
            </div>

            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Andaman Islands</span>
                <span className="text-xs font-bold text-emerald-400">🟢 Crystal Lagoon</span>
              </div>
              <strong className="text-lg font-bold text-foreground block">Radhanagar Beach</strong>
              <div className="text-[11px] text-muted-foreground space-y-1">
                <p>Wave Risk: Low (0.4m)</p>
                <p>Crowd Density: 24%</p>
                <p>Wind: 12 km/h • Temp: 30°C</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLE RADAR HERO SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-950 via-amber-950/20 to-slate-900 p-8 sm:p-10 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-amber-300 border border-amber-500/20">
                <Landmark className="size-3.5" /> New Module: Temple Radar
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
                Sacred Shorelines: Discover 190+ Indian Coastal Temples
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Connect your beach holiday with ancient spiritual heritage. From Somnath and Dwarka on the Arabian Sea to Jagannath Puri and the Shore Temple on the Bay of Bengal, explore verified sacred sanctums, festival timings, and visiting etiquette.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild className="rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold text-xs">
                  <Link to="/temples">
                    Launch Temple Radar <ArrowRight className="ml-1.5 size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl border-amber-500/30 text-amber-300 text-xs">
                  <Link to="/map">
                    <MapPin className="mr-1.5 size-3.5" /> View on Map
                  </Link>
                </Button>
              </div>
            </div>

            {/* Quick Cards Grid */}
            <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-96">
              {[
                { name: "Somnath", deity: "Shiva", state: "Gujarat", img: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=400&auto=format&fit=crop&q=80", id: "T0001" },
                { name: "Dwarkadhish", deity: "Krishna", state: "Gujarat", img: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=400&auto=format&fit=crop&q=80", id: "T0002" },
                { name: "Jagannath Puri", deity: "Jagannath", state: "Odisha", img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=400&auto=format&fit=crop&q=80", id: "T0064" },
                { name: "Murudeshwar", deity: "Shiva", state: "Karnataka", img: "https://images.unsplash.com/photo-1600100397608-f010f443b718?w=400&auto=format&fit=crop&q=80", id: "T0027" },
              ].map((item) => (
                <Link
                  key={item.id}
                  to="/temples/$templeId"
                  params={{ templeId: item.id }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 aspect-[4/3] bg-slate-950 block hover:border-amber-400/50 transition-all"
                >
                  <img src={item.img} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 text-white">
                    <strong className="text-xs font-bold block truncate">{item.name}</strong>
                    <span className="text-[10px] text-amber-300 font-mono block truncate">Lord {item.deity}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DISCOVER. CONTRIBUTE. GET REWARDED. (3-Step Section) */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl border border-amber-500/30 p-8 sm:p-12 space-y-8 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/20">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
              Responsible Tourism Gamification
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              DISCOVER. CONTRIBUTE. GET REWARDED.
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Earn RoamPoints & Impact Score by helping balance tourism footfall away from crowded beaches.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-surface-2/80 p-6 border border-white/5 space-y-3 relative">
              <span className="text-3xl font-extrabold text-cyan-400/40 font-mono">01</span>
              <h3 className="text-lg font-bold text-foreground">Discover a Hidden Place</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Find uncrowded coves, secret beach viewpoints, or community eco homestays along India's 7,516 km coastline.
              </p>
            </div>

            <div className="rounded-2xl bg-surface-2/80 p-6 border border-white/5 space-y-3 relative">
              <span className="text-3xl font-extrabold text-amber-400/40 font-mono">02</span>
              <h3 className="text-lg font-bold text-foreground">Verify & Contribute</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Submit GPS coordinates, photo evidence, and safety notes. Our AI engine verifies authenticity and eco impact.
              </p>
            </div>

            <div className="rounded-2xl bg-surface-2/80 p-6 border border-white/5 space-y-3 relative">
              <span className="text-3xl font-extrabold text-emerald-400/40 font-mono">03</span>
              <h3 className="text-lg font-bold text-foreground">Earn RoamPoints & Unlock Rewards</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Redeem RoamPoints for vouchers at local cafes, seafood kitchens, and eco stays while leveling up your Coastal Rank.
              </p>
            </div>
          </div>

          <div className="text-center pt-2">
            <Button asChild variant="ocean" size="lg" className="font-bold rounded-2xl">
              <Link to="/hidden-gems">
                Discover Hidden Gems Now <Sparkles className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ROAMRADAR IMPACT STATISTICS SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl border border-teal-500/20 p-8 space-y-6 text-center">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400">
              COMMUNITY IMPACT TELEMETRY (DEMO DATA)
            </span>
            <h2 className="text-3xl font-extrabold text-foreground">
              ROAMRADAR IMPACT
            </h2>
            <p className="text-xs text-muted-foreground">
              Real-time aggregation of responsible coastal tourism contributions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-4xl mx-auto">
            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-1">
              <strong className="text-3xl font-extrabold text-cyan-300 block">12,482</strong>
              <span className="text-xs text-muted-foreground">Hidden Places Discovered</span>
            </div>
            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-1">
              <strong className="text-3xl font-extrabold text-teal-400 block">8,240</strong>
              <span className="text-xs text-muted-foreground">Local Businesses Supported</span>
            </div>
            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-1">
              <strong className="text-3xl font-extrabold text-amber-400 block">31,500</strong>
              <span className="text-xs text-muted-foreground">Low-Crowd Trips Completed</span>
            </div>
            <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-1">
              <strong className="text-3xl font-extrabold text-emerald-400 block">14,820 kg</strong>
              <span className="text-xs text-muted-foreground">Estimated CO₂ Saved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Coastal Destinations Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Live Coastal Radar Index
            </h2>
            <p className="text-sm text-muted-foreground">
              Filtered & ranked according to active suitability algorithm telemetry.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex rounded-xl bg-surface-2 p-1 text-xs">
            <button
              onClick={() => setActiveTab("all")}
              className={`rounded-lg px-3 py-1.5 font-medium transition-all ${
                activeTab === "all" ? "bg-cyan-500 text-slate-950 font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Coasts
            </button>
            <button
              onClick={() => setActiveTab("hidden")}
              className={`rounded-lg px-3 py-1.5 font-medium transition-all ${
                activeTab === "hidden" ? "bg-cyan-500 text-slate-950 font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Hidden Gems 💎
            </button>
            <button
              onClick={() => setActiveTab("family")}
              className={`rounded-lg px-3 py-1.5 font-medium transition-all ${
                activeTab === "family" ? "bg-cyan-500 text-slate-950 font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Family Friendly 👨‍👩‍👧
            </button>
            <button
              onClick={() => setActiveTab("eco")}
              className={`rounded-lg px-3 py-1.5 font-medium transition-all ${
                activeTab === "eco" ? "bg-cyan-500 text-slate-950 font-bold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Eco Certified 🌿
            </button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.slice(0, 6).map((dest) => {
            const isFav = favorites.includes(dest.id);
            return (
              <div
                key={dest.id}
                className="group glass-strong relative overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-950/50"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md border border-cyan-500/20">
                      {dest.state}
                    </span>
                    {dest.isHidden && (
                      <span className="rounded-full bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md border border-amber-500/30">
                        Hidden Gem
                      </span>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(dest.id)}
                    className={`absolute top-3 right-3 flex size-8 items-center justify-center rounded-full backdrop-blur-md transition-transform active:scale-95 ${
                      isFav ? "bg-rose-500 text-white" : "bg-slate-950/60 text-white/70 hover:text-white"
                    }`}
                    aria-label="Toggle favorite"
                  >
                    ♥
                  </button>

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white drop-shadow-md">
                        {dest.name}
                      </h3>
                      <p className="text-xs text-cyan-200/80 flex items-center gap-1">
                        <MapPin className="size-3" /> {dest.activities.slice(0, 2).join(" • ")}
                      </p>
                    </div>
                    <ScoreRing score={dest.dynamicScore} size="sm" />
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-2/60 p-2.5 text-[11px] text-center">
                    <div>
                      <span className="block text-muted-foreground">Safety</span>
                      <strong className="text-emerald-400">{dest.safetyScore}/100</strong>
                    </div>
                    <div>
                      <span className="block text-muted-foreground">Crowd</span>
                      <strong className="text-sky-400">{crowdService.density(dest)}%</strong>
                    </div>
                    <div>
                      <span className="block text-muted-foreground">Budget</span>
                      <strong className="text-cyan-300">₹{(dest.averageBudget / 1000).toFixed(0)}k</strong>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-muted-foreground font-mono">
                      Best: {dest.bestSeason}
                    </span>
                    <Button asChild variant="ghost" size="sm" className="text-xs text-cyan-400 hover:text-cyan-300 p-0 hover:bg-transparent">
                      <Link to="/destinations/$id" params={{ id: dest.id }}>
                        Full Telemetry <ChevronRight className="size-3 ml-0.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-6">
          <Button asChild variant="ocean" size="lg" className="rounded-xl px-8">
            <Link to="/explore">
              View All 35+ Coasts On Interactive Map <Compass className="ml-2 size-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
