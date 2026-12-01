import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  CheckCircle2,
  Compass,
  FilePlus,
  Globe,
  Heart,
  Leaf,
  MapPin,
  Shield,
  Sparkles,
  Star,
  ThumbsUp,
  XCircle,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { useRoam } from "@/hooks/useRoam";
import { gemVerificationService } from "@/services/gemVerificationService";
import type { GemSubmission, HiddenGem } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/hidden-gems")({
  head: () => ({
    meta: [
      { title: "💎 Hidden Gem Discovery & AI Verification | RoamRadar" },
      { name: "description", content: "Discover uncrowded coastal secrets, submit new discoveries, and verify community-submitted hidden gems." },
    ],
  }),
  component: HiddenGemsPage,
});

function HiddenGemsPage() {
  const { hiddenGems, submitHiddenGem, verifyHiddenGem, user } = useRoam();
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [state, setState] = useState("Goa");
  const [lat, setLat] = useState(15.01);
  const [lng, setLng] = useState(74.02);
  const [category, setCategory] = useState("Secret Beach");
  const [description, setDescription] = useState("");
  const [bestTime, setBestTime] = useState("Early Morning (06:00 AM)");
  const [safetyInfo, setSafetyInfo] = useState("Calm waters, shallow entrance.");
  const [accessibility, setAccessibility] = useState("Short 10-min trail walk.");

  const handleSubmitGem = (e: React.FormEvent) => {
    e.preventDefault();
    const submission: GemSubmission = {
      name,
      location,
      state,
      latitude: Number(lat),
      longitude: Number(lng),
      category,
      description,
      photos: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80"],
      bestTime,
      safetyInfo,
      accessibility,
      nearbyBusinesses: "Village Homestay",
    };

    const newGem = gemVerificationService.submissionToGem(submission, user?.name ?? "Explorer");
    submitHiddenGem(newGem);
    setShowSubmitModal(false);
    toast.success("Hidden gem submitted! +350 XP & +250 RoamPoints earned! 🎉");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-amber-300 border border-amber-500/20">
            <Sparkles className="size-3.5" /> AI & Community Verified Hidden Gems
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
            💎 Hidden Gem Discovery Engine
          </h1>
          <p className="text-xs text-muted-foreground">
            Discover lesser-known beaches, secluded coves, and artisanal viewpoints away from heavy tourist congestion.
          </p>
        </div>

        <Button
          onClick={() => setShowSubmitModal(true)}
          variant="ocean"
          size="lg"
          className="font-bold rounded-2xl text-xs shrink-0"
        >
          + DISCOVER A GEM (+350 XP)
        </Button>
      </div>

      {/* Hidden Gems List */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {hiddenGems.map((gem) => (
          <div
            key={gem.id}
            className="glass-strong rounded-3xl border border-amber-500/30 p-6 space-y-5 flex flex-col justify-between shadow-xl hover:border-amber-500/50 transition-all"
          >
            <div className="space-y-4">
              <div className="relative h-48 w-full rounded-2xl overflow-hidden">
                <img src={gem.image} alt={gem.name} className="h-full w-full object-cover" />
                <span className="absolute top-3 left-3 bg-slate-950/80 px-3 py-1 text-xs font-mono font-bold text-amber-300 rounded-full border border-amber-500/30 backdrop-blur-md">
                  💎 {gem.category}
                </span>
                <div className="absolute bottom-3 right-3 bg-slate-950/80 p-1.5 rounded-xl border border-amber-500/30 backdrop-blur-md">
                  <ScoreRing score={gem.gemScore} size="sm" />
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">{gem.state}</span>
                <h3 className="text-xl font-extrabold text-foreground">{gem.name}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{gem.description}</p>
              </div>

              {/* Multi-Factor Verification Metrics */}
              <div className="grid grid-cols-4 gap-1 text-center text-[10px] bg-surface-2 p-2 rounded-2xl border border-white/5">
                <div>
                  <span className="text-muted-foreground block">Authentic</span>
                  <strong className="text-cyan-300 font-bold">{gem.authenticity}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground block">Unique</span>
                  <strong className="text-amber-400 font-bold">{gem.uniqueness}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground block">Safety</span>
                  <strong className="text-emerald-400 font-bold">{gem.safetyScore}</strong>
                </div>
                <div>
                  <span className="text-muted-foreground block">Eco</span>
                  <strong className="text-teal-400 font-bold">{gem.ecoScore}</strong>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                  <BadgeCheck className="size-3.5" /> {gem.verificationStatus}
                </span>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {gem.verificationsCount} Community Verifications
                </span>
              </div>
            </div>

            {/* Community Upvote / Verify Action */}
            <div className="flex items-center gap-2 pt-2 border-t border-border/40">
              <Button
                variant="outline"
                size="sm"
                onClick={() => verifyHiddenGem(gem.id)}
                className="w-full text-xs font-bold rounded-xl border-amber-500/30 text-amber-300 hover:bg-amber-500/10"
              >
                <ThumbsUp className="size-3.5 mr-1" /> Verify Location (+75 💎)
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* USER-SUBMITTED HIDDEN GEM MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-xl rounded-3xl border border-amber-500/30 glass-strong bg-slate-950 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                  Submit Uncrowded Secret Location
                </span>
                <h2 className="text-xl font-bold text-foreground">+ Discover & Submit a Gem</h2>
              </div>
              <button onClick={() => setShowSubmitModal(false)} className="text-muted-foreground text-xs">
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSubmitGem} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">Place Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Secret Butterfly Cove"
                    className="rounded-xl bg-surface-2 text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-xl bg-surface-2 border border-white/10 p-2.5 text-xs text-foreground font-bold"
                  >
                    <option value="Goa">Goa</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl bg-surface-2 border border-white/10 p-2 text-xs text-foreground font-bold"
                  >
                    <option value="Secret Beach">Secret Beach</option>
                    <option value="Hidden Cove">Hidden Cove</option>
                    <option value="Viewpoint">Viewpoint</option>
                    <option value="Artisan Spot">Artisan Spot</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">Latitude</label>
                  <Input
                    type="number"
                    step="0.0001"
                    value={lat}
                    onChange={(e) => setLat(Number(e.target.value))}
                    required
                    className="rounded-xl bg-surface-2 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-foreground">Longitude</label>
                  <Input
                    type="number"
                    step="0.0001"
                    value={lng}
                    onChange={(e) => setLng(Number(e.target.value))}
                    required
                    className="rounded-xl bg-surface-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Description & Highlights</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={3}
                  placeholder="Describe why this place is special, crowd levels, and natural environment..."
                  className="w-full rounded-xl bg-surface-2 border border-white/10 p-2.5 text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Accessibility & Trail Information</label>
                <Input
                  value={accessibility}
                  onChange={(e) => setAccessibility(e.target.value)}
                  placeholder="e.g. 15-min trek from coastal highway"
                  className="rounded-xl bg-surface-2 text-xs"
                />
              </div>

              <div className="rounded-2xl bg-amber-950/30 p-3.5 border border-amber-500/20 text-[11px] text-amber-200">
                <strong className="block text-amber-400 font-bold">AI Gem Verification Process:</strong>
                Submissions are processed by RoamRadar's AI engine for authenticity, uniqueness, and ocean safety before receiving Community Verification status.
              </div>

              <Button type="submit" variant="ocean" size="lg" className="w-full font-extrabold rounded-2xl">
                Run AI Verification & Submit →
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
