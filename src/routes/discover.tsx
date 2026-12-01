import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Filter, MapPin, Sparkles, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";

export const Route = createFileRoute("/discover")({
  head: () => ({
    meta: [
      { title: "Discover Coastal Gems & Secret Beaches | RoamRadar" },
      { name: "description", content: "Explore hidden Indian coastal gems, quiet beaches, surfing hotspots, and eco-certified stays across 8 coastal states." },
    ],
  }),
  component: DiscoverPage,
});

function DiscoverPage() {
  const { toggleFavorite, favorites } = useRoam();
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("All");
  const [hiddenOnly, setHiddenOnly] = useState(false);
  const [familyOnly, setFamilyOnly] = useState(false);

  const states = ["All", ...Array.from(new Set(DESTINATIONS.map((d) => d.state)))];

  const filtered = DESTINATIONS.filter((d) => {
    const q = query.toLowerCase();
    const matchQ = d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q) || d.activities.some((a) => a.toLowerCase().includes(q));
    const matchState = selectedState === "All" || d.state === selectedState;
    const matchHidden = !hiddenOnly || d.isHidden;
    const matchFamily = !familyOnly || d.isFamilyFriendly;
    return matchQ && matchState && matchHidden && matchFamily;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <Sparkles className="size-3.5" /> Curated Coastal Gem Radar
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Discover Hidden & Popular Coasts
        </h1>
        <p className="text-sm text-muted-foreground">
          Find serene secret coves, family-safe shores, or high-energy surf breaks indexed across India's coastline.
        </p>
      </div>

      {/* Filter Control Bar */}
      <div className="glass-strong rounded-3xl border border-cyan-500/20 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by beach name, activity (surfing, diving, seafood)..."
            className="rounded-xl bg-surface-2 border-border text-sm flex-1"
          />
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => setHiddenOnly((v) => !v)}
              className={`flex-1 sm:flex-none rounded-xl px-4 py-2 text-xs font-semibold border transition-all ${
                hiddenOnly ? "bg-amber-500/20 border-amber-400 text-amber-300" : "border-border text-muted-foreground"
              }`}
            >
              💎 Hidden Gems Only
            </button>
            <button
              onClick={() => setFamilyOnly((v) => !v)}
              className={`flex-1 sm:flex-none rounded-xl px-4 py-2 text-xs font-semibold border transition-all ${
                familyOnly ? "bg-cyan-500/20 border-cyan-400 text-cyan-300" : "border-border text-muted-foreground"
              }`}
            >
              👨‍👩‍👧 Family Friendly
            </button>
          </div>
        </div>

        {/* State Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {states.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedState(st)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 font-medium transition-all ${
                selectedState === st
                  ? "bg-cyan-500 text-slate-950 font-bold"
                  : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => {
          const isFav = favorites.includes(d.id);
          return (
            <div
              key={d.id}
              className="group glass-strong relative overflow-hidden rounded-2xl border border-white/10 transition-all hover:border-cyan-500/40 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative h-48 w-full">
                <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md border border-cyan-500/20">
                    {d.state}
                  </span>
                  {d.isHidden && (
                    <span className="rounded-full bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md border border-amber-500/30">
                      Hidden Gem
                    </span>
                  )}
                </div>
                <button
                  onClick={() => toggleFavorite(d.id)}
                  className={`absolute top-3 right-3 flex size-8 items-center justify-center rounded-full backdrop-blur-md ${
                    isFav ? "bg-rose-500 text-white" : "bg-slate-950/60 text-white/70 hover:text-white"
                  }`}
                >
                  ♥
                </button>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">{d.name}</h3>
                    <p className="text-xs text-cyan-200/80">{d.activities.slice(0, 2).join(" • ")}</p>
                  </div>
                  <ScoreRing score={d.overallScore} size="sm" />
                </div>
              </div>
              <div className="p-4 space-y-3 text-xs">
                <p className="text-muted-foreground line-clamp-2">{d.description}</p>
                <div className="flex items-center justify-between border-t border-border/40 pt-2">
                  <span className="text-muted-foreground">Budget: ₹{d.averageBudget.toLocaleString("en-IN")}</span>
                  <Button asChild variant="ghost" size="sm" className="text-xs text-cyan-400 p-0 hover:bg-transparent">
                    <Link to="/destinations/$id" params={{ id: d.id }}>
                      Inspect Radar <ChevronRight className="size-3 ml-0.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
