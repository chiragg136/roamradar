import { createFileRoute } from "@tanstack/react-router";
import {
  AlertOctagon,
  LifeBuoy,
  Phone,
  PhoneCall,
  ShieldAlert,
  Waves,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "SOS Coastal Emergency Mode | RoamRadar" },
      { name: "description", content: "Immediate emergency hotlines for Indian Coast Guard (1554), marine rescue, rip current survival steps, and beach safety protocols." },
    ],
  }),
  component: EmergencyPage,
});

const EMERGENCY_HOTLINES = [
  { name: "Indian Coast Guard Emergency", number: "1554", desc: "24/7 National Maritime Search & Rescue", primary: true },
  { name: "National Emergency Helpline", number: "112", desc: "Unified Disaster & Police Assistance", primary: true },
  { name: "Tourist Police Helpline", number: "1363", desc: "Dedicated Tourist Protection Services", primary: false },
  { name: "Marine Ambulance & First Aid", number: "108", desc: "Immediate Coastal Medical Response", primary: false },
];

const RIP_CURRENT_STEPS = [
  "DON'T PANIC — Rip currents drag you away from shore, NOT underwater.",
  "DON'T SWIM AGAINST THE CURRENT — You will exhaust yourself unnecessarily.",
  "SWIM PARALLEL TO SHORE — Swim sideways out of the narrow current channel.",
  "FLOAT OR TREAD WATER — If you cannot break free, float calmly and wave for help.",
];

function EmergencyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      {/* High-contrast SOS Alert Banner */}
      <div className="rounded-3xl border-2 border-rose-500 bg-gradient-to-b from-rose-950 via-slate-950 to-slate-950 p-6 sm:p-8 space-y-6 text-center shadow-2xl shadow-rose-950/80">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-rose-500 text-slate-950 mx-auto animate-pulse">
          <AlertOctagon className="size-10" />
        </div>

        <div className="space-y-2">
          <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-rose-400 bg-rose-500/20 px-3 py-1 rounded-full border border-rose-500/40">
            HIGH PRIORITY EMERGENCY PROTOCOL
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Coastal SOS & Emergency Mode
          </h1>
          <p className="text-sm text-rose-200/90 max-w-xl mx-auto">
            Tap any hotline below for direct immediate connection to official Indian maritime rescue units.
          </p>
        </div>

        {/* 1-Tap Emergency Hotlines Grid */}
        <div className="grid gap-4 sm:grid-cols-2 text-left pt-2">
          {EMERGENCY_HOTLINES.map((h) => (
            <a
              key={h.number}
              href={`tel:${h.number}`}
              className={`flex items-center justify-between rounded-2xl p-5 border transition-all duration-300 ${
                h.primary
                  ? "bg-rose-600 hover:bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-950/50 scale-105"
                  : "bg-surface-2 hover:bg-surface-3 text-foreground border-white/10"
              }`}
            >
              <div className="space-y-1">
                <span className="text-xs font-mono opacity-80 block">{h.desc}</span>
                <strong className="text-lg font-extrabold block">{h.name}</strong>
              </div>
              <div className="flex items-center gap-2 font-mono font-extrabold text-2xl bg-black/30 px-3 py-1.5 rounded-xl shrink-0">
                <PhoneCall className="size-6 animate-bounce" /> {h.number}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Offline Water Safety & Rip Current Survival Checklist */}
      <div className="glass-strong rounded-3xl border border-caution/40 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-caution flex items-center gap-2">
          <LifeBuoy className="size-6" /> How to Survive a Coastal Rip Current
        </h2>

        <div className="space-y-3 text-xs">
          {RIP_CURRENT_STEPS.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3 rounded-2xl bg-surface-2/80 p-3.5 border border-white/5">
              <span className="flex size-6 items-center justify-center rounded-full bg-caution/20 text-caution font-bold font-mono text-xs shrink-0">
                {idx + 1}
              </span>
              <p className="text-foreground leading-relaxed font-semibold pt-0.5">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
