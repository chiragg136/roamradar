import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Bookmark,
  Calendar,
  CheckCircle2,
  Compass,
  Crown,
  Globe,
  Heart,
  Leaf,
  MapPin,
  Package as PkgIcon,
  Receipt,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRoam } from "@/hooks/useRoam";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "User Profile & Explorer Stats | RoamRadar" },
      { name: "description", content: "View your traveler rank, unlocked badges, impact statistics, and coastal state passport." },
    ],
  }),
  component: ProfilePage,
});

const BADGES = [
  { id: "beach_explorer", name: "Beach Explorer", desc: "Explored 5+ coastal beaches", icon: "🏖️" },
  { id: "gem_hunter", name: "Hidden Gem Hunter", desc: "Discovered & verified hidden coves", icon: "💎" },
  { id: "eco_warrior", name: "Eco Traveller", desc: "Saved over 50kg of travel CO₂", icon: "🌿" },
  { id: "guardian", name: "Coastal Guardian", desc: "Earned 85+ Impact Score", icon: "🌊" },
  { id: "local_hero", name: "Local Hero", desc: "Supported 5+ local artisans & eateries", icon: "🏪" },
  { id: "safety_reporter", name: "Safety Reporter", desc: "Verified wave safety alerts", icon: "🛡️" },
];

function ProfilePage() {
  const { user, visitedStates, bookings, hiddenGems, reviews, ecoPoints } = useRoam();

  const levelProgress = user ? Math.round(((user.xp % 500) / 500) * 100) : 75;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Profile Header */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="flex size-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-300 text-slate-950 font-extrabold text-3xl shadow-xl shadow-cyan-500/20 shrink-0">
              {user?.name.charAt(0) ?? "A"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">{user?.name ?? "Aarav Sharma"}</h1>
                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  Lvl {user?.level ?? 12}
                </span>
              </div>
              <p className="text-xs text-cyan-300 font-mono mt-0.5">{user?.title ?? "Explorer III"} • {user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Button asChild variant="outline" size="sm" className="font-bold rounded-xl text-xs border-cyan-500/30 text-cyan-300">
              <Link to="/payments"><Receipt className="size-3.5 mr-1" /> Payments & Receipts</Link>
            </Button>
            <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs">
              <Link to="/planner">Plan Next Trip →</Link>
            </Button>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted-foreground">Level {user?.level ?? 12} Progress ({user?.title})</span>
            <span className="text-cyan-400 font-mono">{user?.xp ?? 2850} / {user?.nextLevelXp ?? 3500} XP ({levelProgress}%)</span>
          </div>
          <div className="h-3 w-full rounded-full bg-surface-2 overflow-hidden border border-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-400 via-cyan-400 to-amber-300 transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Explorer Telemetry Statistics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <div className="glass-strong rounded-2xl p-4 border border-cyan-500/20 text-center space-y-1">
          <span className="text-[10px] text-muted-foreground block uppercase">RoamPoints</span>
          <strong className="text-xl font-extrabold text-cyan-300">{user?.roamPoints ?? 1240} 💎</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-teal-500/20 text-center space-y-1">
          <span className="text-[10px] text-muted-foreground block uppercase">Impact Score</span>
          <strong className="text-xl font-extrabold text-teal-400">{user?.impactScore ?? 87}/100 🌱</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-amber-500/20 text-center space-y-1">
          <span className="text-[10px] text-muted-foreground block uppercase">States Stamped</span>
          <strong className="text-xl font-extrabold text-amber-400">{visitedStates.length} / 12</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-sky-500/20 text-center space-y-1">
          <span className="text-[10px] text-muted-foreground block uppercase">Trips Booked</span>
          <strong className="text-xl font-extrabold text-sky-400">{bookings.length}</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-emerald-500/20 text-center space-y-1">
          <span className="text-[10px] text-muted-foreground block uppercase">Gems Discovered</span>
          <strong className="text-xl font-extrabold text-emerald-400">{hiddenGems.length}</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-rose-500/20 text-center space-y-1">
          <span className="text-[10px] text-muted-foreground block uppercase">Estimated CO₂ Saved</span>
          <strong className="text-xl font-extrabold text-rose-400">148 kg</strong>
        </div>
      </div>

      {/* Collectible Badges Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Award className="size-5 text-amber-400" /> Collectible Badges & Achievements
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BADGES.map((b) => (
            <div key={b.id} className="glass-strong rounded-2xl border border-teal-500/30 p-4 flex items-center gap-3">
              <div className="text-3xl p-2 rounded-xl bg-surface-2 border border-white/5">{b.icon}</div>
              <div>
                <strong className="text-sm font-bold text-foreground block">{b.name}</strong>
                <span className="text-xs text-muted-foreground">{b.desc}</span>
                <span className="block text-[10px] font-mono font-bold text-teal-400 uppercase mt-0.5">UNLOCKED 🏆</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
