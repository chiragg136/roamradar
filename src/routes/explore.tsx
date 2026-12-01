import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  Filter,
  Layers,
  MapPin,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Users,
  Waves,
  X,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CoastalMap } from "@/components/map/CoastalMap";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";
import { crowdService } from "@/services/crowdService";
import type { Destination, RiskLevel } from "@/types";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore Coastal Radar Map | RoamRadar" },
      { name: "description", content: "Interactive Leaflet geospatial ocean radar map for 35+ Indian beaches. Filter by wave risk, crowd density, and suitability scores." },
    ],
  }),
  component: ExplorePage,
});

function ExplorePage() {
  const { toggleFavorite, favorites } = useRoam();
  const [selectedDest, setSelectedDest] = useState<Destination | null>(DESTINATIONS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState<string>("All");
  const [selectedRisk, setSelectedRisk] = useState<string>("All");
  const [onlyHidden, setOnlyHidden] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const states = ["All", ...Array.from(new Set(DESTINATIONS.map((d) => d.state)))];

  const filtered = DESTINATIONS.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.activities.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesState = selectedState === "All" || d.state === selectedState;
    const matchesRisk = selectedRisk === "All" || d.waveRisk === selectedRisk;
    const matchesHidden = !onlyHidden || d.isHidden;
    return matchesSearch && matchesState && matchesRisk && matchesHidden;
  });

  return (
    <div className="relative flex h-[calc(100vh-4.5rem)] w-full overflow-hidden bg-slate-950">
      {/* Top Search & Filter Bar Overlay */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 glass-strong rounded-2xl p-1.5 border border-cyan-500/30 shadow-2xl w-full max-w-md">
          <Search className="ml-3 size-4 text-cyan-400 shrink-0" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coast, state, or activity..."
            className="border-0 bg-transparent text-xs focus-visible:ring-0 placeholder:text-muted-foreground"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFilterDrawerOpen((v) => !v)}
            className="text-xs text-cyan-300 hover:bg-cyan-500/20 shrink-0 rounded-xl"
          >
            <SlidersHorizontal className="size-3.5 mr-1" /> Filters ({filtered.length})
          </Button>
        </div>

        {/* State Quick Selector */}
        <div className="pointer-events-auto hidden md:flex items-center gap-1.5 glass-strong rounded-2xl p-1.5 border border-white/10 overflow-x-auto max-w-xl scrollbar-none">
          {states.slice(0, 7).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedState(st)}
              className={`rounded-xl px-3 py-1 text-xs font-medium transition-all ${
                selectedState === st
                  ? "bg-cyan-500 text-slate-950 font-bold"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Drawer / Sidebar overlay */}
      {filterDrawerOpen && (
        <div className="absolute top-18 left-4 z-30 w-80 glass-strong rounded-2xl border border-cyan-500/30 p-5 shadow-2xl space-y-4 animate-in fade-in slide-in-from-left duration-200">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Filter className="size-4 text-cyan-400" /> Radar Map Filters
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="size-7 rounded-full"
              onClick={() => setFilterDrawerOpen(false)}
            >
              <X className="size-4" />
            </Button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-muted-foreground font-semibold mb-1">State / Region</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full rounded-xl bg-surface-2 border border-border p-2 text-foreground focus:outline-none focus:border-cyan-500"
              >
                {states.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-muted-foreground font-semibold mb-1">Wave Safety Risk</label>
              <div className="flex gap-2">
                {["All", "Low", "Medium", "High"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setSelectedRisk(r)}
                    className={`flex-1 rounded-lg py-1.5 text-[11px] font-semibold border ${
                      selectedRisk === r
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                        : "border-border text-muted-foreground hover:border-white/20"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyHidden}
                  onChange={(e) => setOnlyHidden(e.target.checked)}
                  className="rounded border-cyan-500/50 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-foreground font-medium">Show Hidden Gems Only 💎</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Main Map Canvas */}
      <div className="h-full w-full">
        <CoastalMap
          destinations={filtered}
          selectedId={selectedDest?.id ?? null}
          onSelect={(d) => setSelectedDest(d)}
        />
      </div>

      {/* Selected Destination Inspector Drawer (Bottom Right) */}
      {selectedDest && (
        <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-20 glass-strong rounded-2xl border border-cyan-500/40 p-4 shadow-2xl animate-in fade-in slide-in-from-bottom duration-300 space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selectedDest.image}
                alt={selectedDest.name}
                className="size-14 rounded-xl object-cover border border-cyan-500/30 shrink-0"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  {selectedDest.state}
                </span>
                <h4 className="text-base font-extrabold text-foreground">{selectedDest.name}</h4>
                <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <MapPin className="size-3 text-cyan-400" /> {selectedDest.activities[0]}
                </p>
              </div>
            </div>
            <ScoreRing score={selectedDest.overallScore} size="sm" />
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {selectedDest.description}
          </p>

          <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-2/80 p-2 text-center text-[11px]">
            <div>
              <span className="block text-[10px] text-muted-foreground">Ocean Safety</span>
              <strong className="text-emerald-400">{selectedDest.safetyScore}/100</strong>
            </div>
            <div>
              <span className="block text-[10px] text-muted-foreground">Crowd Density</span>
              <strong className="text-sky-400">{crowdService.density(selectedDest)}%</strong>
            </div>
            <div>
              <span className="block text-[10px] text-muted-foreground">Budget/Day</span>
              <strong className="text-cyan-300">₹{(selectedDest.averageBudget / 1000).toFixed(0)}k</strong>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Button asChild variant="ocean" size="sm" className="flex-1 text-xs">
              <Link to="/destinations/$id" params={{ id: selectedDest.id }}>
                View Full Radar <ChevronRight className="size-3 ml-1" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleFavorite(selectedDest.id)}
              className="text-xs border-cyan-500/30 text-cyan-300"
            >
              {favorites.includes(selectedDest.id) ? "♥ Saved" : "Save"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
