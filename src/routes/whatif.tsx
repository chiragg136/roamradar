import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  UserCheck,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { DESTINATIONS } from "@/data/destinations";
import { aiService } from "@/services/aiService";
import { DEFAULT_WEIGHTS, WEIGHT_LABELS, normalise } from "@/services/scoring";
import type { Weights } from "@/types";

export const Route = createFileRoute("/whatif")({
  head: () => ({
    meta: [
      { title: "What-If Scenario Simulator | RoamRadar" },
      { name: "description", content: "Simulate custom weighting algorithms, crowd shifts, and weather constraints across 35 coastal destinations." },
    ],
  }),
  component: WhatIfPage,
});

const PERSONAS: Array<{ name: string; icon: string; weights: Weights }> = [
  {
    name: "Safety First Family",
    icon: "🛡️",
    weights: { safety: 0.45, weather: 0.15, crowd: 0.1, pollution: 0.1, budget: 0.05, eco: 0.1, season: 0.05 },
  },
  {
    name: "Eco Backpacker",
    icon: "🌿",
    weights: { safety: 0.15, weather: 0.1, crowd: 0.2, pollution: 0.15, budget: 0.1, eco: 0.25, season: 0.05 },
  },
  {
    name: "Budget Explorer",
    icon: "💰",
    weights: { safety: 0.15, weather: 0.1, crowd: 0.1, pollution: 0.05, budget: 0.45, eco: 0.05, season: 0.1 },
  },
  {
    name: "Solitude Seeker",
    icon: "🏖️",
    weights: { safety: 0.15, weather: 0.1, crowd: 0.45, pollution: 0.1, budget: 0.05, eco: 0.1, season: 0.05 },
  },
];

function WhatIfPage() {
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);

  const normalized = normalise(weights);

  // Recalculate all 35 destinations with active custom weights
  const rescored = DESTINATIONS.map((d) => {
    const { total, contributions } = aiService.calculateSuitability(d, normalized);
    return { ...d, totalScore: total, contributions };
  }).sort((a, b) => b.totalScore - a.totalScore);

  const handleSliderChange = (key: keyof Weights, val: number) => {
    setWeights((prev) => ({ ...prev, [key]: val }));
  };

  const handleReset = () => {
    setWeights(DEFAULT_WEIGHTS);
  };

  const applyPersona = (pWeights: Weights) => {
    setWeights(pWeights);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <SlidersHorizontal className="size-3.5" /> Interactive Suitability Simulator
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          "What-If" Scenario Radar
        </h1>
        <p className="text-sm text-muted-foreground">
          Adjust the relative weight of each coastal dimension or choose a traveler persona to see real-time destination rankings shift.
        </p>
      </div>

      {/* Preset Personas */}
      <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <UserCheck className="size-4" /> Quick Traveler Persona Presets
          </h2>
          <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs text-muted-foreground hover:text-foreground">
            <RefreshCw className="size-3.5 mr-1" /> Reset to Default
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PERSONAS.map((p) => (
            <button
              key={p.name}
              onClick={() => applyPersona(p.weights)}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface-2/80 p-3.5 text-left text-xs hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all group"
            >
              <span className="text-2xl">{p.icon}</span>
              <div>
                <strong className="text-foreground font-semibold block group-hover:text-cyan-300">
                  {p.name}
                </strong>
                <span className="text-[10px] text-muted-foreground">Click to apply weights</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Sliders and Live Rankings Grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Sliders Column (5 cols) */}
        <div className="lg:col-span-5 glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-6">
          <h3 className="text-base font-bold text-foreground border-b border-border/60 pb-3">
            Custom Weight Sliders
          </h3>

          <div className="space-y-4 text-xs">
            {(Object.keys(WEIGHT_LABELS) as Array<keyof Weights>).map((key) => {
              const val = weights[key];
              const normPct = Math.round(normalized[key] * 100);
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex justify-between font-semibold">
                    <span className="text-foreground">{WEIGHT_LABELS[key]}</span>
                    <span className="text-cyan-400 font-mono">{normPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={val}
                    onChange={(e) => handleSliderChange(key, parseFloat(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Real-time Ranked Results (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="size-4 text-cyan-400" /> Dynamic Suitability Reranking (35 Coasts)
            </h3>
          </div>

          <div className="space-y-3">
            {rescored.map((d, index) => (
              <div
                key={d.id}
                className="glass-strong flex items-center justify-between rounded-2xl border border-white/10 p-4 transition-all hover:border-cyan-500/40 hover:bg-cyan-950/20"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 font-mono font-bold text-xs">
                    #{index + 1}
                  </span>
                  <img
                    src={d.image}
                    alt={d.name}
                    className="size-12 rounded-xl object-cover border border-cyan-500/20"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-foreground">{d.name}</h4>
                    <span className="text-[11px] text-muted-foreground">
                      {d.state} • {d.activities[0]}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <ScoreRing score={d.totalScore} size="sm" />
                  <Button asChild variant="ghost" size="sm" className="text-xs text-cyan-400 hover:text-cyan-300 p-0">
                    <Link to="/destinations/$id" params={{ id: d.id }}>
                      Inspect <ChevronRight className="size-3 ml-0.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
