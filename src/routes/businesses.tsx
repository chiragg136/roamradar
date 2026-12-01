import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  Heart,
  Hotel,
  Leaf,
  MapPin,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Tag,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DESTINATIONS } from "@/data/destinations";
import { HOTELS, RESTAURANTS, SHOPS } from "@/data/coastalDataset";
import { useRoam } from "@/hooks/useRoam";
import { toast } from "sonner";

export const Route = createFileRoute("/businesses")({
  head: () => ({
    meta: [
      { title: "Support Local Coastal Businesses | RoamRadar" },
      { name: "description", content: "Discover and support verified local hotels, family restaurants, handicraft stores, and coastal adventure guides." },
    ],
  }),
  component: LocalBusinessesPage,
});

function LocalBusinessesPage() {
  const { toggleTrip, trip, addXpAndPoints } = useRoam();
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [stateFilter, setStateFilter] = useState<string>("all");

  const allBusinesses = DESTINATIONS.flatMap((d) =>
    d.nearbyBusinesses.map((b) => ({ ...b, state: d.state, destId: d.id, destName: d.name }))
  );

  const filtered = allBusinesses.filter((b) => {
    if (categoryFilter !== "all" && b.category !== categoryFilter) return false;
    if (stateFilter !== "all" && b.state !== stateFilter) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-teal-300 border border-teal-500/20">
          <Store className="size-3.5" /> Sustainable Local Economy Network
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Support Local Coastal Businesses
        </h1>
        <p className="text-sm text-muted-foreground">
          Empower coastal communities by booking direct with family-run homestays, traditional fish kitchens, GI-tagged artisans, and eco guides.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-strong rounded-2xl p-4 border border-cyan-500/20 text-xs">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <span className="font-mono text-muted-foreground uppercase font-bold shrink-0">Category:</span>
          {["all", "Eco Hotel", "Restaurant", "Handicraft", "Adventure"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-xl px-3 py-1.5 font-bold transition-all shrink-0 ${
                categoryFilter === cat
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat === "all" ? "All Categories" : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="font-mono text-muted-foreground uppercase font-bold shrink-0">State:</span>
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="rounded-xl bg-surface-2 border border-white/10 p-2 text-xs text-foreground font-bold w-full sm:w-44"
          >
            <option value="all">All States</option>
            <option value="Goa">Goa</option>
            <option value="Kerala">Kerala</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
          </select>
        </div>
      </div>

      {/* Business Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((biz, idx) => (
          <div
            key={idx}
            className="glass-strong rounded-3xl border border-cyan-500/20 p-5 space-y-4 flex flex-col justify-between hover:border-cyan-500/40 transition-all shadow-xl"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                  {biz.category}
                </span>
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                  <Star className="size-3.5 fill-amber-400" /> {biz.rating}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-foreground">{biz.name}</h3>
                <span className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                  <MapPin className="size-3 text-cyan-400" /> Near {biz.destName}, {biz.state} • {biz.distanceKm} km away
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center text-xs pt-1">
                <div className="rounded-xl bg-surface-2 p-2 border border-white/5">
                  <span className="text-muted-foreground block text-[10px]">Price Tier</span>
                  <strong className="text-cyan-300 font-bold">{biz.price}</strong>
                </div>
                <div className="rounded-xl bg-surface-2 p-2 border border-white/5">
                  <span className="text-muted-foreground block text-[10px]">Eco Score</span>
                  <strong className="text-teal-400 font-bold">{biz.ecoScore}/100</strong>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  addXpAndPoints(100, 50, "LOCAL SUPPORT REWARD!", `Supported ${biz.name}`);
                }}
                className="flex-1 text-xs border-cyan-500/30 text-cyan-300 font-bold rounded-xl"
              >
                <Tag className="size-3.5 mr-1" /> Get Offer
              </Button>

              <Button
                variant="ocean"
                size="sm"
                onClick={() => {
                  toggleTrip(biz.destId);
                  toast.success(`Added ${biz.name} to active trip itinerary!`);
                }}
                className="flex-1 text-xs font-bold rounded-xl"
              >
                + Add to Trip
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
