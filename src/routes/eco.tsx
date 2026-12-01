import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  Globe,
  Leaf,
  Recycle,
  Sparkles,
  TreePine,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DESTINATIONS } from "@/data/destinations";

export const Route = createFileRoute("/eco")({
  head: () => ({
    meta: [
      { title: "EcoRoute & Coastal Sustainability Tracker | RoamRadar" },
      { name: "description", content: "Discover certified eco-beaches, calculate carbon impact by travel mode, and support local coastal eco-friendly businesses." },
    ],
  }),
  component: EcoPage,
});

function EcoPage() {
  const [km, setKm] = useState(350);
  const [travelMode, setTravelMode] = useState<"train" | "electric" | "car" | "flight">("train");

  const emissionFactors = {
    train: 0.04,
    electric: 0.06,
    car: 0.18,
    flight: 0.25,
  };

  const calculatedCarbon = Math.round(km * emissionFactors[travelMode]);
  const ecoBeaches = [...DESTINATIONS].sort((a, b) => b.ecoScore - a.ecoScore).slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-teal-300 border border-teal-500/20">
          <Leaf className="size-3.5" /> Sustainable Coastal Tourism Framework
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          EcoRoute & Sustainability Tracker
        </h1>
        <p className="text-sm text-muted-foreground">
          Explore certified low-impact coastal destinations, track transport emissions, and direct travel spending toward verified local eco-businesses.
        </p>
      </div>

      {/* Carbon Calculator Tool */}
      <div className="glass-strong rounded-3xl border border-teal-500/20 p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Recycle className="size-5 text-teal-400" /> Interactive Coastal Carbon Transport Calculator
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-12 items-center">
          <div className="md:col-span-7 space-y-4 text-xs">
            <div>
              <label className="block text-muted-foreground font-semibold mb-1.5">Travel Distance (Km)</label>
              <Input
                type="number"
                value={km}
                onChange={(e) => setKm(Number(e.target.value))}
                className="rounded-xl bg-surface-2 border-border text-sm"
              />
            </div>

            <div>
              <label className="block text-muted-foreground font-semibold mb-1.5">Mode of Transport</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { key: "train", label: "🚆 Train" },
                  { key: "electric", label: "⚡ EV / Bus" },
                  { key: "car", label: "🚗 Petrol Car" },
                  { key: "flight", label: "✈️ Flight" },
                ].map((mode) => (
                  <button
                    key={mode.key}
                    type="button"
                    onClick={() => setTravelMode(mode.key as any)}
                    className={`rounded-xl py-2 text-xs font-semibold border transition-all ${
                      travelMode === mode.key
                        ? "bg-teal-500 text-slate-950 border-teal-400 font-bold"
                        : "border-border text-muted-foreground hover:border-white/20"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl bg-teal-950/30 p-6 border border-teal-500/30 text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-teal-400">Estimated Carbon Output</span>
            <span className="text-4xl font-extrabold text-white">{calculatedCarbon} kg CO₂</span>
            <p className="text-xs text-muted-foreground">
              Swapping from flight/car to train saves ~{Math.max(0, Math.round(km * 0.2 - calculatedCarbon))} kg CO₂!
            </p>
          </div>
        </div>
      </div>

      {/* Top Eco Certified Coasts */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">
          Top-Rated Eco Certified Beaches (Eco Index &gt; 88)
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ecoBeaches.map((d) => (
            <div
              key={d.id}
              className="glass-strong rounded-2xl border border-teal-500/20 p-5 space-y-3 hover:border-teal-500/40 transition-all"
            >
              <div className="flex items-center gap-3">
                <img src={d.image} alt={d.name} className="size-14 rounded-xl object-cover border border-teal-500/30" />
                <div>
                  <h3 className="text-base font-bold text-foreground">{d.name}</h3>
                  <span className="text-xs text-teal-300 font-semibold">{d.state}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{d.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-border/40 text-xs">
                <span className="text-teal-400 font-mono font-bold">{d.ecoScore}/100 Eco Score</span>
                <Link to="/destinations/$id" params={{ id: d.id }} className="text-cyan-400 hover:underline font-semibold flex items-center">
                  Inspect <ChevronRight className="size-3 ml-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
