import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Compass,
  DollarSign,
  Hotel,
  Leaf,
  MapPin,
  Package as PkgIcon,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sliders,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BEACH_PACKAGES } from "@/data/packagesData";
import { bookingService } from "@/services/bookingService";
import type { Package, PackageCustomization } from "@/types";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Curated Coastal Beach Packages & Deals | RoamRadar" },
      { name: "description", content: "Explore all-inclusive Indian coastal travel packages with customizable hotel tiers, eco transport, and water sports." },
    ],
  }),
  component: BeachPackagesPage,
});

function BeachPackagesPage() {
  const navigate = useNavigate();
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null);

  // Package Customization Drawer State
  const [hotelTier, setHotelTier] = useState<"3-star" | "4-star" | "5-star">("4-star");
  const [transport, setTransport] = useState<"Public" | "Shared" | "Private">("Shared");
  const [selectedActivities, setSelectedActivities] = useState<string[]>([
    "Water Sports",
    "Local Food Tasting",
  ]);

  const toggleActivity = (act: string) => {
    setSelectedActivities((prev) =>
      prev.includes(act) ? prev.filter((a) => a !== act) : [...prev, act]
    );
  };

  const customization: PackageCustomization = {
    hotelTier,
    transport,
    activities: selectedActivities,
  };

  const customCalc = selectedPkg
    ? bookingService.calculateCustomization(selectedPkg, customization)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <PkgIcon className="size-3.5" /> All-Inclusive Coastal Tourism Packages
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Curated Coastal Beach Packages
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose from verified eco stays, lifeguard-patrolled beaches, and customizable activity packages across India's coastline.
        </p>
      </div>

      {/* Package Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {BEACH_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-5 flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
          >
            <div className="space-y-4">
              <div className="relative h-48 w-full rounded-2xl overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
                <span className="absolute top-3 left-3 bg-slate-950/80 px-3 py-1 text-xs font-mono font-bold text-cyan-300 rounded-full border border-cyan-500/30 backdrop-blur-md">
                  {pkg.state}
                </span>
                <span className="absolute bottom-3 right-3 bg-emerald-500/90 text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded-lg shadow">
                  ★ {pkg.rating} Rating
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  {pkg.duration}
                </span>
                <h3 className="text-xl font-bold text-foreground leading-snug">{pkg.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{pkg.description}</p>
              </div>

              {/* Price & Inclusions */}
              <div className="flex items-baseline gap-2">
                <strong className="text-2xl font-extrabold text-cyan-300">
                  ₹{pkg.price.toLocaleString("en-IN")}
                </strong>
                <span className="text-xs text-muted-foreground line-through">
                  ₹{pkg.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-emerald-400 font-bold">Per Person</span>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3.5 border border-white/5 space-y-1.5 text-xs">
                <strong className="text-cyan-300 block text-[11px] uppercase tracking-wider">
                  Package Inclusions:
                </strong>
                <ul className="space-y-1 text-muted-foreground text-[11px]">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-3 text-emerald-400 shrink-0" /> {inc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Safety & Eco Score Badges */}
              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="rounded-xl bg-surface-2/80 p-2 border border-white/5">
                  <span className="text-muted-foreground block text-[10px]">Safety Score</span>
                  <strong className="text-emerald-400 text-sm">{pkg.safetyScore}/100</strong>
                </div>
                <div className="rounded-xl bg-surface-2/80 p-2 border border-white/5">
                  <span className="text-muted-foreground block text-[10px]">Eco Score</span>
                  <strong className="text-teal-400 text-sm">{pkg.ecoScore}/100</strong>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedPkg(pkg)}
                className="flex-1 text-xs border-cyan-500/30 text-cyan-300 font-bold rounded-xl"
              >
                <Sliders className="size-3.5 mr-1" /> Customize
              </Button>

              <Button
                variant="ocean"
                size="sm"
                onClick={() => navigate({ to: `/booking/${pkg.id}` })}
                className="flex-1 text-xs font-bold rounded-xl"
              >
                Book Now →
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* PACKAGE CUSTOMIZATION DRAWER / MODAL */}
      {selectedPkg && customCalc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-lg rounded-3xl border border-cyan-500/30 glass-strong bg-slate-950 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                  Dynamic Package Customizer
                </span>
                <h2 className="text-xl font-bold text-foreground">{selectedPkg.title}</h2>
              </div>
              <button
                onClick={() => setSelectedPkg(null)}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                ✕ Close
              </button>
            </div>

            {/* Customization Controls */}
            <div className="space-y-4 text-xs">
              {/* Hotel Tier */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Hotel Accommodation Tier</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["3-star", "4-star", "5-star"] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setHotelTier(tier)}
                      className={`rounded-xl p-2.5 font-semibold border transition-all ${
                        hotelTier === tier
                          ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                          : "bg-surface-2 border-white/5 text-muted-foreground"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transport Mode */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Coastal Transport Mode</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Public", "Shared", "Private"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTransport(t)}
                      className={`rounded-xl p-2.5 font-semibold border transition-all ${
                        transport === t
                          ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                          : "bg-surface-2 border-white/5 text-muted-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-on Activities */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Add-on Experiences & Activities</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Water Sports",
                    "Local Food Tasting",
                    "Sunset Sailing",
                    "Heritage Walk",
                  ].map((act) => (
                    <button
                      key={act}
                      type="button"
                      onClick={() => toggleActivity(act)}
                      className={`rounded-xl p-2.5 font-semibold text-left border transition-all ${
                        selectedActivities.includes(act)
                          ? "bg-teal-500/20 text-teal-300 border-teal-500/40 font-bold"
                          : "bg-surface-2 border-white/5 text-muted-foreground"
                      }`}
                    >
                      {selectedActivities.includes(act) ? "✓ " : "+ "} {act}
                    </button>
                  ))}
                </div>
              </div>

              {/* DYNAMIC TELEMETRY CALCULATOR DISPLAY */}
              <div className="rounded-2xl bg-cyan-950/40 p-4 border border-cyan-500/30 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  Dynamically Calculated Package Telemetry:
                </span>

                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="rounded-xl bg-slate-950 p-2">
                    <span className="text-muted-foreground block text-[10px]">Total Price</span>
                    <strong className="text-cyan-300 text-sm font-extrabold">
                      ₹{customCalc.totalPrice.toLocaleString("en-IN")}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-slate-950 p-2">
                    <span className="text-muted-foreground block text-[10px]">Safety Score</span>
                    <strong className="text-emerald-400 text-sm font-extrabold">
                      {customCalc.safetyScore}/100
                    </strong>
                  </div>
                  <div className="rounded-xl bg-slate-950 p-2">
                    <span className="text-muted-foreground block text-[10px]">Eco Score</span>
                    <strong className="text-teal-400 text-sm font-extrabold">
                      {customCalc.ecoScore}/100
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={() => {
                navigate({ to: `/booking/${selectedPkg.id}` });
              }}
              variant="ocean"
              size="lg"
              className="w-full font-bold rounded-2xl"
            >
              Proceed to Booking with Customizations →
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
