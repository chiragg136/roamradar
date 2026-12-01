import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CheckCircle2,
  Compass,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";
import type { Review } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Community Reviews & Coastal Verifications | RoamRadar" },
      { name: "description", content: "Read and submit multi-factor coastal reviews covering ocean safety, cleanliness, value, and eco impact." },
    ],
  }),
  component: ReviewsPage,
});

const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    destinationId: "agonda",
    destinationName: "Agonda Beach",
    userName: "Riya Patel",
    rating: 5,
    safetyRating: 5,
    cleanlinessRating: 5,
    experienceRating: 5,
    valueRating: 4,
    ecoRating: 5,
    comment: "Pristine turtle nesting beach! Waves were very gentle, lifeguards on active duty until sunset, and local homestays served authentic fish thalis with zero single-use plastic.",
    timestamp: "2 days ago",
    helpfulCount: 24,
    isVerified: true,
  },
  {
    id: "rev-2",
    destinationId: "varkala",
    destinationName: "Varkala Beach",
    userName: "Karan Verma",
    rating: 4.8,
    safetyRating: 4,
    cleanlinessRating: 5,
    experienceRating: 5,
    valueRating: 5,
    ecoRating: 5,
    comment: "The cliff views are breathtaking! Be careful with the undertow at low tide, but the flagged swim zone near the south end was very safe.",
    timestamp: "1 week ago",
    helpfulCount: 18,
    isVerified: true,
  },
];

function ReviewsPage() {
  const { user, addReview, reviews } = useRoam();
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [destId, setDestId] = useState(DESTINATIONS[0].id);
  const [rating, setRating] = useState(5);
  const [safetyRating, setSafetyRating] = useState(5);
  const [cleanlinessRating, setCleanlinessRating] = useState(5);
  const [ecoRating, setEcoRating] = useState(5);
  const [comment, setComment] = useState("");

  const allReviews = [...reviews, ...INITIAL_REVIEWS];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const dest = DESTINATIONS.find((d) => d.id === destId) ?? DESTINATIONS[0];
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      destinationId: dest.id,
      destinationName: dest.name,
      userName: user?.name ?? "Coastal Explorer",
      rating,
      safetyRating,
      cleanlinessRating,
      experienceRating: rating,
      valueRating: rating,
      ecoRating,
      comment,
      timestamp: "Just now",
      helpfulCount: 1,
      isVerified: true,
    };

    addReview(newRev);
    setShowModal(false);
    toast.success("Review published! +100 XP & +50 RoamPoints earned! 🎉");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
            <MessageSquare className="size-3.5" /> Verified Explorer Community Feedback
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mt-1">
            Community Reviews & Safety Reports
          </h1>
          <p className="text-xs text-muted-foreground">
            Multi-factor ratings covering ocean wave safety, beach cleanliness, eco impact, and traveler value.
          </p>
        </div>

        <Button
          onClick={() => setShowModal(true)}
          variant="ocean"
          size="lg"
          className="font-bold rounded-2xl text-xs shrink-0"
        >
          + Write Review (+100 XP)
        </Button>
      </div>

      {/* Reviews Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {allReviews.map((r) => (
          <div
            key={r.id}
            className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4 shadow-xl hover:border-cyan-500/40 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-bold text-sm">
                  {r.userName.charAt(0)}
                </div>
                <div>
                  <strong className="text-sm font-bold text-foreground block">{r.userName}</strong>
                  <span className="text-[11px] text-muted-foreground">{r.destinationName} • {r.timestamp}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-amber-400 font-bold text-xs">
                <Star className="size-4 fill-amber-400" /> {r.rating} / 5
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">"{r.comment}"</p>

            {/* Multi-Factor Breakdown */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] bg-surface-2 p-2.5 rounded-2xl border border-white/5">
              <div>
                <span className="text-muted-foreground block">Ocean Safety</span>
                <strong className="text-emerald-400 font-bold">★ {r.safetyRating}/5</strong>
              </div>
              <div>
                <span className="text-muted-foreground block">Cleanliness</span>
                <strong className="text-cyan-300 font-bold">★ {r.cleanlinessRating}/5</strong>
              </div>
              <div>
                <span className="text-muted-foreground block">Eco Score</span>
                <strong className="text-teal-400 font-bold">★ {r.ecoRating}/5</strong>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-border/40">
              <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                <BadgeCheck className="size-3.5" /> Verified Explorer Review
              </span>
              <button
                onClick={() => toast.success("Marked review as helpful!")}
                className="text-xs text-muted-foreground hover:text-cyan-300 flex items-center gap-1"
              >
                <ThumbsUp className="size-3" /> Helpful ({r.helpfulCount})
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* WRITE REVIEW MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-lg rounded-3xl border border-cyan-500/30 glass-strong bg-slate-950 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                  Community Verification Form
                </span>
                <h2 className="text-xl font-bold text-foreground">+ Write Beach Review</h2>
              </div>
              <button onClick={() => setShowModal(false)} className="text-muted-foreground text-xs">
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Select Coastal Destination</label>
                <select
                  value={destId}
                  onChange={(e) => setDestId(e.target.value)}
                  className="w-full rounded-xl bg-surface-2 border border-white/10 p-2.5 text-xs text-foreground font-bold"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}, {d.state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-foreground">Overall Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full rounded-xl bg-surface-2 border border-white/10 p-2 text-xs text-foreground font-bold"
                  >
                    {[5, 4, 3, 2, 1].map((val) => (
                      <option key={val} value={val}>★ {val}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground">Safety Rating</label>
                  <select
                    value={safetyRating}
                    onChange={(e) => setSafetyRating(Number(e.target.value))}
                    className="w-full rounded-xl bg-surface-2 border border-white/10 p-2 text-xs text-foreground font-bold"
                  >
                    {[5, 4, 3, 2, 1].map((val) => (
                      <option key={val} value={val}>★ {val}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground">Eco Rating</label>
                  <select
                    value={ecoRating}
                    onChange={(e) => setEcoRating(Number(e.target.value))}
                    className="w-full rounded-xl bg-surface-2 border border-white/10 p-2 text-xs text-foreground font-bold"
                  >
                    {[5, 4, 3, 2, 1].map((val) => (
                      <option key={val} value={val}>★ {val}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Detailed Feedback & Safety Notes</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={3}
                  placeholder="Share wave conditions, lifeguard cover, food quality, or eco sustainability tips..."
                  className="w-full rounded-xl bg-surface-2 border border-white/10 p-2.5 text-xs text-foreground"
                />
              </div>

              <Button type="submit" variant="ocean" size="lg" className="w-full font-extrabold rounded-2xl">
                Publish Review (+100 XP & +50 💎) →
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
