import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  LifeBuoy,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Waves,
  Wind,
  ChevronRight,
  MapPin,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WeatherLineChart } from "@/components/charts/WeatherLineChart";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { DESTINATIONS } from "@/data/destinations";
import { oceanSafetyService } from "@/services/oceanSafetyService";
import { weatherService } from "@/services/weatherService";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Coastal Ocean Safety Radar | RoamRadar" },
      { name: "description", content: "Real-time ocean wave risk monitoring, rip current warnings, lifeguard patrol advisories, and weather forecasts across Indian beaches." },
    ],
  }),
  component: SafetyPage,
});

function SafetyPage() {
  const [selectedDestId, setSelectedDestId] = useState(DESTINATIONS[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  const alerts = oceanSafetyService.getAlerts(DESTINATIONS);
  const selectedDest = DESTINATIONS.find((d) => d.id === selectedDestId) ?? DESTINATIONS[0];
  const oceanState = oceanSafetyService.getOceanState(selectedDest);
  const forecast = weatherService.getForecast(selectedDest);

  const safestBeaches = [...DESTINATIONS].sort((a, b) => b.safetyScore - a.safetyScore).slice(0, 5);
  const highRiskBeaches = [...DESTINATIONS].filter((d) => d.waveRisk === "High" || d.safetyScore < 80);

  const filteredBeaches = DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-caution/20 px-3.5 py-1 text-xs font-mono font-semibold text-caution border border-caution/30">
          <ShieldAlert className="size-3.5 animate-pulse" /> Live Marine & Wave Hazard Telemetry
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Coastal Ocean Safety Radar
        </h1>
        <p className="text-sm text-muted-foreground">
          Real-time ocean risk warnings, wave height forecasts, rip current advisories and lifeguard coverage across 35+ coastal locations.
        </p>
      </div>

      {/* Emergency Action Banner */}
      <div className="glass-strong rounded-3xl border border-rose-500/40 bg-gradient-to-r from-rose-950/40 via-slate-950 to-slate-950 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-400 shrink-0">
            <LifeBuoy className="size-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Need Immediate Coastal Assistance?</h3>
            <p className="text-xs text-muted-foreground">
              Direct hotlines for Indian Coast Guard (1554), Maritime Emergency, & Marine Patrol.
            </p>
          </div>
        </div>
        <Button asChild variant="destructive" size="lg" className="rounded-xl font-bold shrink-0">
          <Link to="/emergency">
            <PhoneCall className="mr-2 size-4" /> Open SOS Emergency Mode
          </Link>
        </Button>
      </div>

      {/* Active Advisories List */}
      <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <AlertTriangle className="size-5 text-caution" /> Active Coastal Advisories & Warnings ({alerts.length})
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {alerts.map((a) => (
            <div
              key={a.id}
              className={`rounded-2xl p-4 border text-xs space-y-2 ${
                a.severity === "high"
                  ? "bg-rose-950/20 border-rose-500/30 text-rose-200"
                  : "bg-caution/10 border-caution/30 text-amber-200"
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span className="uppercase tracking-wider">{a.location}</span>
                <span className="rounded bg-black/40 px-2 py-0.5 font-mono text-[10px]">
                  {a.severity.toUpperCase()} SEVERITY
                </span>
              </div>
              <p className="text-muted-foreground">{a.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Beach Safety Inspector Tool */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
              Real-Time Marine Inspector
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Select Beach to Inspect Ocean Telemetry
            </h2>
          </div>

          <div className="w-full sm:w-72">
            <select
              value={selectedDestId}
              onChange={(e) => setSelectedDestId(e.target.value)}
              className="w-full rounded-xl bg-surface-2 border border-cyan-500/30 p-2.5 text-xs text-foreground font-semibold"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}, {d.state} ({d.safetyScore}/100 Safety)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Beach Ocean State Display */}
        <div className="grid gap-6 md:grid-cols-12 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={selectedDest.image}
                alt={selectedDest.name}
                className="size-16 rounded-2xl object-cover border border-cyan-500/30 shrink-0"
              />
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400">{selectedDest.state}</span>
                <h3 className="text-2xl font-extrabold text-foreground">{selectedDest.name}</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="size-3 text-cyan-400" /> Lat {selectedDest.latitude}, Lng {selectedDest.longitude}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
                <span className="text-muted-foreground block text-[10px]">Wave Risk</span>
                <strong className={`text-sm ${oceanState.waveRisk === "High" ? "text-rose-400" : "text-emerald-400"}`}>
                  {oceanState.waveRisk} ({oceanState.waveHeightM}m)
                </strong>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
                <span className="text-muted-foreground block text-[10px]">Rip Current</span>
                <strong className="text-sm text-cyan-300">{oceanState.ripCurrentRisk} Risk</strong>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
                <span className="text-muted-foreground block text-[10px]">Lifeguard Cover</span>
                <strong className={`text-sm ${oceanState.lifeguardOnDuty ? "text-emerald-400" : "text-amber-400"}`}>
                  {oceanState.lifeguardOnDuty ? "Active Patrol" : "Unpatrolled"}
                </strong>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
                <span className="text-muted-foreground block text-[10px]">Safety Score</span>
                <strong className="text-sm text-emerald-400">{selectedDest.safetyScore}/100</strong>
              </div>
            </div>

            <div className="rounded-2xl bg-cyan-950/30 p-3.5 border border-cyan-500/20 text-xs text-cyan-200 space-y-1">
              <strong className="text-cyan-400 font-bold block">Official Swim Advisory:</strong>
              <p className="text-muted-foreground">{oceanState.swimAdvice}</p>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center justify-center space-y-2 text-center">
            <ScoreRing score={selectedDest.safetyScore} size="lg" />
            <span className="text-xs text-muted-foreground font-mono">Ocean Safety Score Index</span>
          </div>
        </div>
      </div>

      {/* Safest vs Weather Forecast Grid */}
      <div className="grid gap-8 md:grid-cols-2">
        {/* Safest Swimming Beaches */}
        <div className="glass-strong rounded-3xl border border-emerald-500/20 p-6 space-y-4">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="size-5 text-emerald-400" /> Top 5 Safest Swimming Beaches Right Now
          </h3>

          <div className="space-y-3">
            {safestBeaches.map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-2xl bg-surface-2/80 p-3.5 border border-white/5 text-xs">
                <div className="flex items-center gap-3">
                  <img src={b.image} alt={b.name} className="size-10 rounded-xl object-cover" />
                  <div>
                    <strong className="text-foreground font-bold block">{b.name}</strong>
                    <span className="text-muted-foreground text-[11px]">{b.state} • Lifeguard Covered</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-bold block text-sm">{b.safetyScore}/100</span>
                  <Link to="/destinations/$id" params={{ id: b.id }} className="text-cyan-400 text-[11px] hover:underline">
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather & Wave Forecast Chart */}
        <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <Wind className="size-5 text-cyan-400" /> 7-Day Weather & Wind Trend ({selectedDest.name})
          </h3>
          <p className="text-xs text-muted-foreground">
            Temperature (°C) vs Wind speed (km/h) telemetry curve.
          </p>
          <WeatherLineChart data={forecast} />
        </div>
      </div>
    </div>
  );
}
