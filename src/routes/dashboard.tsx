import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bookmark,
  Calendar,
  Compass,
  Crown,
  Heart,
  Leaf,
  MapPin,
  Package as PkgIcon,
  Shield,
  ShieldAlert,
  Sparkles,
  Trophy,
  User,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";
import { oceanSafetyService } from "@/services/oceanSafetyService";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "User Control Center Dashboard | RoamRadar" },
      { name: "description", content: "Manage your active trip itineraries, saved destinations, eco-points balance, and personal coastal preferences." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { user, favorites, itinerary, bookings, hiddenGems, visitedStates } = useRoam();

  const savedDestinations = DESTINATIONS.filter((d) => favorites.includes(d.id));
  const alerts = oceanSafetyService.getAlerts(DESTINATIONS);

  // Personalized Recommendations based on User Preferences
  const recommended = DESTINATIONS.filter((d) => {
    if (user?.preferences.crowdPreference === "Quiet Only" && d.crowdScore < 70) return false;
    if (user?.preferences.safetyPreference === "Strict" && d.safetyScore < 82) return false;
    return true;
  }).slice(0, 3);

  const levelProgress = user ? Math.round(((user.xp % 500) / 500) * 100) : 75;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
            <Sparkles className="size-3.5" /> Explorer Control Center
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Welcome back, <span className="text-cyan-400">{user ? user.name : "Explorer"}</span> 👋
          </h1>
          <p className="text-xs text-muted-foreground">
            Track your level progress, active trip itineraries, safety alerts, and personalized coastal recommendations.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs">
            <Link to="/planner">
              <Compass className="size-4 mr-1.5" /> Plan New Trip
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="text-xs border-cyan-500/30 text-cyan-300 rounded-xl">
            <Link to="/hidden-gems">+ Submit Gem</Link>
          </Button>
        </div>
      </div>

      {/* ROAM LEVEL & GAMIFICATION CARD */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-300 text-slate-950 font-extrabold text-2xl shadow-xl shadow-cyan-500/20">
              Lvl {user?.level ?? 12}
            </div>
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block">
                ROAM LEVEL: {user?.title ?? "Explorer III"}
              </span>
              <h2 className="text-xl font-bold text-foreground">
                {user?.name ?? "Aarav Sharma"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {visitedStates.length} Coastal States Stamped • {bookings.length} Booked Trips
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-2xl bg-surface-2 p-3 border border-amber-500/30 space-y-1">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block">Total XP</span>
              <strong className="text-lg font-extrabold text-amber-400 flex items-center justify-center gap-1">
                <Zap className="size-4 text-amber-400" /> {user?.xp ?? 2850}
              </strong>
            </div>

            <div className="rounded-2xl bg-surface-2 p-3 border border-cyan-500/30 space-y-1">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block">RoamPoints</span>
              <strong className="text-lg font-extrabold text-cyan-300 flex items-center justify-center gap-1">
                <Sparkles className="size-4 text-cyan-400" /> {user?.roamPoints ?? 1240} 💎
              </strong>
            </div>

            <div className="rounded-2xl bg-surface-2 p-3 border border-teal-500/30 space-y-1">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block">Impact Score</span>
              <strong className="text-lg font-extrabold text-teal-400 flex items-center justify-center gap-1">
                <Leaf className="size-4 text-teal-400" /> {user?.impactScore ?? 87}/100
              </strong>
            </div>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted-foreground">Level {user?.level ?? 12} Progress to Next Rank</span>
            <span className="text-cyan-400 font-mono">{user?.xp ?? 2850} / {user?.nextLevelXp ?? 3500} XP ({levelProgress}%)</span>
          </div>
          <div className="h-3 w-full rounded-full bg-surface-2 overflow-hidden border border-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-400 via-cyan-400 to-amber-300 transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-muted-foreground font-mono">Dynamic multi-criteria linear rewards engine active</span>
            <Button asChild variant="outline" size="sm" className="h-7 text-xs border-amber-500/30 text-amber-300 font-bold rounded-lg hover:bg-amber-500/10">
              <Link to="/gamification">
                <Trophy className="size-3.5 mr-1 text-amber-400" /> Open Gamification Hub →
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* OVERVIEW STATS ROW */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="glass-strong rounded-2xl p-4 border border-cyan-500/20 text-center space-y-1">
          <span className="block text-[11px] text-muted-foreground uppercase font-mono">Saved Destinations</span>
          <strong className="text-2xl font-extrabold text-cyan-300">{favorites.length}</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-teal-500/20 text-center space-y-1">
          <span className="block text-[11px] text-muted-foreground uppercase font-mono">Booked Packages</span>
          <strong className="text-2xl font-extrabold text-teal-400">{bookings.length}</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-sky-500/20 text-center space-y-1">
          <span className="block text-[11px] text-muted-foreground uppercase font-mono">Hidden Gems</span>
          <strong className="text-2xl font-extrabold text-sky-400">{hiddenGems.length}</strong>
        </div>
        <div className="glass-strong rounded-2xl p-4 border border-rose-500/20 text-center space-y-1">
          <span className="block text-[11px] text-muted-foreground uppercase font-mono">Safety Alerts</span>
          <strong className="text-2xl font-extrabold text-rose-400">{alerts.length} Active</strong>
        </div>
      </div>

      {/* ACTIVE / UPCOMING TRIPS SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <PkgIcon className="size-5 text-cyan-400" /> Upcoming & Booked Trips
          </h2>
          <Link to="/trips" className="text-xs text-cyan-400 hover:underline font-semibold">
            View All Trips ({bookings.length}) →
          </Link>
        </div>

        {bookings.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {bookings.map((b) => (
              <div key={b.id} className="glass-strong rounded-3xl border border-cyan-500/30 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Booking ID: {b.id}</span>
                    <h3 className="text-base font-bold text-foreground">{b.packageTitle}</h3>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {b.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-surface-2 p-2">
                    <span className="text-muted-foreground block text-[10px]">Travel Date</span>
                    <strong className="text-foreground">{b.date}</strong>
                  </div>
                  <div className="rounded-xl bg-surface-2 p-2">
                    <span className="text-muted-foreground block text-[10px]">Travelers</span>
                    <strong className="text-cyan-300">{b.travelers} Person(s)</strong>
                  </div>
                  <div className="rounded-xl bg-surface-2 p-2">
                    <span className="text-muted-foreground block text-[10px]">Paid Amount</span>
                    <strong className="text-emerald-400">₹{b.amount.toLocaleString("en-IN")}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-muted-foreground">Hotel: {b.hotelTier} • Transport: {b.transport}</span>
                  <Link to="/trips" className="text-cyan-400 font-semibold hover:underline">
                    View Receipt →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-strong rounded-3xl border border-white/10 p-8 text-center space-y-4">
            <h3 className="text-lg font-bold text-foreground">No Upcoming Trips Booked</h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Explore curated beach packages or use the AI Travel Planner to schedule your next coastal trip.
            </p>
            <Button asChild variant="ocean" size="sm">
              <Link to="/packages">Explore Beach Packages</Link>
            </Button>
          </div>
        )}
      </div>

      {/* RECOMMENDED FOR YOU CARDS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="size-5 text-amber-400" /> Recommended For You
            </h2>
            <p className="text-xs text-muted-foreground">
              Personalized matches derived from your preferences ({user?.preferences.travelerType ?? "Couple"}, {user?.preferences.safetyPreference ?? "Strict"} Safety, {user?.preferences.crowdPreference ?? "Quiet Only"}).
            </p>
          </div>
          <Link to="/explore" className="text-xs text-cyan-400 hover:underline font-semibold">
            Browse All Beaches →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {recommended.map((d) => (
            <div key={d.id} className="glass-strong rounded-3xl border border-cyan-500/20 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative h-44 w-full rounded-2xl overflow-hidden">
                  <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
                  <span className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 text-[10px] font-mono font-bold text-cyan-300 rounded-full border border-cyan-500/30 backdrop-blur-md">
                    {d.state}
                  </span>
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 p-1.5 rounded-xl border border-cyan-500/30 backdrop-blur-md">
                    <ScoreRing score={d.overallScore} size="sm" />
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-foreground">{d.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{d.description}</p>
                </div>

                <div className="grid grid-cols-3 gap-1 text-center text-[10px]">
                  <div className="rounded-lg bg-surface-2 p-1.5">
                    <span className="text-muted-foreground block">Safety</span>
                    <strong className="text-emerald-400 font-bold">{d.safetyScore}</strong>
                  </div>
                  <div className="rounded-lg bg-surface-2 p-1.5">
                    <span className="text-muted-foreground block">Crowd</span>
                    <strong className="text-sky-400 font-bold">{d.crowdScore}</strong>
                  </div>
                  <div className="rounded-lg bg-surface-2 p-1.5">
                    <span className="text-muted-foreground block">Eco Score</span>
                    <strong className="text-teal-400 font-bold">{d.ecoScore}</strong>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button asChild variant="ocean" size="sm" className="w-full text-xs font-bold rounded-xl">
                  <Link to="/destinations/$id" params={{ id: d.id }}>
                    Inspect Telemetry
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
