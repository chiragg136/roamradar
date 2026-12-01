import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Compass,
  DollarSign,
  Heart,
  Hotel,
  Leaf,
  MapPin,
  ShoppingBag,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Utensils,
  Waves,
  Wind,
  ArrowUpRight,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { ScoreBar } from "@/components/ui-kit/ScoreBar";
import { ScoreRadarChart } from "@/components/charts/ScoreRadarChart";
import { CrowdBarChart } from "@/components/charts/CrowdBarChart";
import { destinationService } from "@/services/destinationService";
import { aiService } from "@/services/aiService";
import { crowdService } from "@/services/crowdService";
import { useRoam } from "@/hooks/useRoam";
import { NotFoundState } from "@/components/ui-kit/states";

export const Route = createFileRoute("/destinations/$id")({
  head: ({ params }) => {
    const dest = destinationService.getSync(params.id);
    return {
      meta: [
        { title: dest ? `${dest.name}, ${dest.state} Coastal Radar | RoamRadar` : "Destination | RoamRadar" },
        { name: "description", content: dest ? dest.description : "Coastal suitability telemetry detail." },
      ],
    };
  },
  component: DestinationDetailPage,
});

function DestinationDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, toggleTrip, trip } = useRoam();
  const [activeTab, setActiveTab] = useState<"overview" | "hotels" | "food" | "markets">("overview");

  const destination = destinationService.getSync(id);

  if (!destination) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20">
        <NotFoundState message="The requested coastal telemetry record could not be found." />
      </div>
    );
  }

  const explanation = aiService.explainScore(destination);
  const crowdPrediction = aiService.predictCrowd(destination);
  const advice = aiService.generateTravelAdvice(destination);
  const isFav = favorites.includes(destination.id);
  const isTrip = trip.includes(destination.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: "/explore" })}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4 mr-1.5" /> Back to Radar Map
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toggleFavorite(destination.id)}
            className={`text-xs border-cyan-500/30 ${isFav ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : "text-cyan-300"}`}
          >
            <Heart className={`size-3.5 mr-1 ${isFav ? "fill-rose-400 text-rose-400" : ""}`} />
            {isFav ? "Saved to Favorites" : "Save Destination"}
          </Button>
          <Button
            variant="ocean"
            size="sm"
            onClick={() => toggleTrip(destination.id)}
            className="text-xs font-bold"
          >
            {isTrip ? "In Active Trip" : "Add to Trip"}
          </Button>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 glass-strong shadow-2xl">
        <div className="relative h-72 sm:h-96 w-full">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <div className="absolute top-4 left-4 flex gap-2">
            <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md border border-cyan-500/30">
              {destination.state}
            </span>
            {destination.isHidden && (
              <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md border border-amber-500/30">
                Hidden Gem 💎
              </span>
            )}
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white drop-shadow-md">
                {destination.name}
              </h1>
              <p className="text-xs sm:text-sm text-cyan-100/90 leading-relaxed drop-shadow">
                {destination.description}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0 bg-slate-950/80 p-3 rounded-2xl border border-cyan-500/30 backdrop-blur-md">
              <ScoreRing score={explanation.total} size="lg" />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Suitability Index</span>
                <span className="text-sm font-bold text-cyan-300">{explanation.verdict.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation Bar */}
      <div className="flex rounded-2xl bg-surface-2 p-1.5 text-xs sm:text-sm max-w-2xl border border-cyan-500/20">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 rounded-xl py-2 font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "overview" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Sparkles className="size-4" /> Telemetry Overview
        </button>
        <button
          onClick={() => setActiveTab("hotels")}
          className={`flex-1 rounded-xl py-2 font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "hotels" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Hotel className="size-4" /> Stays ({destination.hotels?.length ?? 0})
        </button>
        <button
          onClick={() => setActiveTab("food")}
          className={`flex-1 rounded-xl py-2 font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "food" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Utensils className="size-4" /> Cuisine & Food ({destination.restaurants?.length ?? 0})
        </button>
        <button
          onClick={() => setActiveTab("markets")}
          className={`flex-1 rounded-xl py-2 font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "markets" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ShoppingBag className="size-4" /> Markets & Crafts ({destination.shops?.length ?? 0})
        </button>
      </div>

      {/* TAB CONTENT: Overview */}
      {activeTab === "overview" && (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column (7 cols): Radar chart & 7-dimension breakdown */}
          <div className="lg:col-span-7 space-y-8">
            <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Sparkles className="size-4 text-cyan-400" /> 7-Dimension Radar Multi-Factor Analysis
                </h3>
              </div>
              <ScoreRadarChart destination={destination} />
              <p className="text-xs text-muted-foreground leading-relaxed bg-surface-2/60 p-3 rounded-xl border border-white/5">
                {explanation.summary}
              </p>
            </div>

            <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
              <h3 className="text-base font-bold text-foreground">Score Factor Decomposition</h3>
              <div className="space-y-3">
                {explanation.contributions.map((c) => (
                  <ScoreBar key={c.key} label={c.label} score={c.score} weight={c.weight} />
                ))}
              </div>
            </div>

            <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Users className="size-4 text-sky-400" /> Live & Hourly Crowd Forecast
                  </h3>
                  <p className="text-xs text-muted-foreground">{crowdPrediction.advice}</p>
                </div>
                <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20">
                  {crowdPrediction.nowPercent}% Density ({crowdPrediction.label})
                </span>
              </div>
              <CrowdBarChart data={crowdPrediction.curve} />
            </div>
          </div>

          {/* Right Column (5 cols): Ocean safety, weather, eco businesses, alternatives */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Waves className="size-4 text-cyan-400" /> Ocean & Weather Telemetry
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl bg-surface-2/80 p-3 border border-white/5 space-y-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <ShieldAlert className="size-3.5 text-caution" /> Wave Risk
                  </span>
                  <strong className="text-sm text-foreground">{destination.waveRisk}</strong>
                </div>
                <div className="rounded-2xl bg-surface-2/80 p-3 border border-white/5 space-y-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Sun className="size-3.5 text-amber-400" /> Temperature
                  </span>
                  <strong className="text-sm text-foreground">{destination.temperature}°C</strong>
                </div>
                <div className="rounded-2xl bg-surface-2/80 p-3 border border-white/5 space-y-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Wind className="size-3.5 text-cyan-400" /> Wind Speed
                  </span>
                  <strong className="text-sm text-foreground">{destination.windSpeed} km/h</strong>
                </div>
                <div className="rounded-2xl bg-surface-2/80 p-3 border border-white/5 space-y-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <DollarSign className="size-3.5 text-emerald-400" /> Avg Daily Budget
                  </span>
                  <strong className="text-sm text-foreground">₹{destination.averageBudget.toLocaleString("en-IN")}</strong>
                </div>
              </div>

              <div className="rounded-2xl bg-cyan-950/30 p-3.5 border border-cyan-500/20 text-xs text-cyan-200 space-y-1.5">
                <span className="font-semibold uppercase tracking-wider text-[10px] text-cyan-400">RoamRadar Travel Guidance:</span>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {advice.map((adv, i) => (
                    <li key={i}>{adv}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="glass-strong rounded-3xl border border-teal-500/20 p-6 space-y-4">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Leaf className="size-4 text-teal-400" /> Verified Local Eco Stays & Guides
              </h3>
              <div className="space-y-3">
                {destination.nearbyBusinesses.map((biz, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded-2xl bg-surface-2/60 p-3 border border-white/5 text-xs">
                    <div>
                      <strong className="text-foreground font-semibold block">{biz.name}</strong>
                      <span className="text-muted-foreground text-[11px]">
                        {biz.category} • {biz.distanceKm} km away
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-teal-400 font-bold block">{biz.ecoScore}/100 Eco</span>
                      <span className="text-muted-foreground text-[11px]">{biz.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {explanation.weaknesses.length > 0 && (
              <div className="glass-strong rounded-3xl border border-sky-500/20 p-6 space-y-4">
                <h3 className="text-base font-bold text-foreground">Quieter / Safer Nearby Alternatives</h3>
                <div className="space-y-3">
                  {aiService.findAlternatives(destination, 2).map((alt) => (
                    <div key={alt.destination.id} className="rounded-2xl bg-surface-2/80 p-3.5 border border-white/5 text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <strong className="text-cyan-300 font-bold">{alt.destination.name}</strong>
                        <span className="text-emerald-400 font-mono font-semibold">{alt.destination.overallScore}/100</span>
                      </div>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{alt.reason}</p>
                      <Link
                        to="/destinations/$id"
                        params={{ id: alt.destination.id }}
                        className="inline-flex items-center text-[11px] text-cyan-400 hover:underline font-semibold pt-1"
                      >
                        Inspect Alternative <ArrowUpRight className="size-3 ml-0.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Hotels */}
      {activeTab === "hotels" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Hotel className="size-5 text-cyan-400" /> Verified Hotels & Stays in {destination.state}
            </h2>
            <span className="text-xs text-muted-foreground font-mono">Real INR Prices & Star Ratings</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(destination.hotels && destination.hotels.length > 0
              ? destination.hotels
              : []
            ).map((h) => (
              <div key={h.id} className="glass-strong rounded-3xl border border-cyan-500/20 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full">
                    {h.starRating} Rating
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {h.priceLow} - {h.pricePeak} / night
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">{h.name}</h3>
                  <span className="text-xs text-muted-foreground">{h.city}, {h.state} • {h.category}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{h.notes}</p>
                <div className="rounded-2xl bg-surface-2 p-3 text-[11px] text-foreground/80 space-y-1">
                  <strong className="text-cyan-300 block">Amenities:</strong>
                  <p>{h.amenities}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Cuisine & Food */}
      {activeTab === "food" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Utensils className="size-5 text-cyan-400" /> Authentic Coastal Cuisine & Restaurants ({destination.state})
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(destination.restaurants && destination.restaurants.length > 0
              ? destination.restaurants
              : []
            ).map((r) => (
              <div key={r.id} className="glass-strong rounded-3xl border border-amber-500/20 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full">
                    {r.cuisine}
                  </span>
                  <span className="text-xs font-semibold text-cyan-300">{r.avgMealPrice} / person</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">{r.name}</h3>
                  <span className="text-xs text-muted-foreground">{r.city}, {r.state}</span>
                </div>
                <div className="rounded-2xl bg-surface-2 p-3 text-[11px] space-y-1">
                  <strong className="text-amber-300 block">Must-Try Specialities:</strong>
                  <p className="text-foreground font-medium">{r.mustTryDishes}</p>
                </div>
                <p className="text-xs text-muted-foreground italic">"{r.notes}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Markets & Crafts */}
      {activeTab === "markets" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <ShoppingBag className="size-5 text-cyan-400" /> Local Markets & GI-Tagged Artisanal Crafts ({destination.state})
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(destination.shops && destination.shops.length > 0
              ? destination.shops
              : []
            ).map((s) => (
              <div key={s.id} className="glass-strong rounded-3xl border border-teal-500/20 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full">
                    {s.category}
                  </span>
                  {s.giTagged && (
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <BadgeCheck className="size-3" /> GI Tagged
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">{s.name}</h3>
                  <span className="text-xs text-muted-foreground">{s.city}, {s.state}</span>
                </div>
                <div className="rounded-2xl bg-surface-2 p-3 text-[11px] space-y-1">
                  <strong className="text-teal-300 block">Key Products Sold:</strong>
                  <p className="text-foreground font-medium">{s.keyProducts}</p>
                </div>
                <p className="text-xs text-muted-foreground">{s.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
