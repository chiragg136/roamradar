import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  Compass,
  Globe,
  Leaf,
  MapPin,
  Shield,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui-kit/Counter";
import { useRoam } from "@/hooks/useRoam";
import { STATE_SUMMARIES } from "@/data/coastalDataset";
import { toast } from "sonner";

export const Route = createFileRoute("/passport")({
  head: () => ({
    meta: [
      { title: "Coastal Passport & Eco Rewards | RoamRadar" },
      { name: "description", content: "Track visited coastal states, earn eco-points, unlock explorer badges, and view your eco-travel impact score." },
    ],
  }),
  component: PassportPage,
});

const ALL_COASTAL_STATES = [
  { name: "Gujarat", beaches: "Mandvi, Dwarka, Diu, Shivrajpur", code: "GJ", km: 1600 },
  { name: "Maharashtra", beaches: "Tarkarli, Ganpatipule, Alibaug, Murud", code: "MH", km: 720 },
  { name: "Goa", beaches: "Baga, Agonda, Palolem, Morjim", code: "GA", km: 160 },
  { name: "Karnataka", beaches: "Gokarna, Malpe, Karwar, Murudeshwar", code: "KA", km: 320 },
  { name: "Kerala", beaches: "Varkala, Kovalam, Marari, Bekal", code: "KL", km: 590 },
  { name: "Tamil Nadu", beaches: "Marina, Dhanushkodi, Mahabalipuram", code: "TN", km: 1076 },
  { name: "Andhra Pradesh", beaches: "RK Beach, Rushikonda, Suryalanka", code: "AP", km: 974 },
  { name: "Odisha", beaches: "Puri, Chandipur, Gopalpur, Konark", code: "OD", km: 480 },
  { name: "West Bengal", beaches: "Digha, Mandarmani, Bakkhali", code: "WB", km: 210 },
  { name: "Andaman & Nicobar", beaches: "Radhanagar, Elephant, Bharatpur", code: "AN", km: 1912 },
  { name: "Lakshadweep", beaches: "Agatti Lagoon, Bangaram Atoll", code: "LD", km: 132 },
  { name: "Puducherry", beaches: "Promenade, Paradise Beach", code: "PY", km: 30 },
];

const BADGES = [
  { id: "konkan", name: "Konkan Trailblazer", desc: "Visited Goa & Maharashtra coastal belts", icon: "🏖️", requiredStates: ["Goa", "Maharashtra"] },
  { id: "malabar", name: "Malabar Guardian", desc: "Explored Kerala & Karnataka coasts", icon: "🌴", requiredStates: ["Kerala", "Karnataka"] },
  { id: "coromandel", name: "Coromandel Pioneer", desc: "Visited Tamil Nadu & Andhra Pradesh shorelines", icon: "🌅", requiredStates: ["Tamil Nadu", "Andhra Pradesh"] },
  { id: "ut_voyager", name: "Island & UT Explorer", desc: "Explored Andaman, Lakshadweep or Puducherry", icon: "🏝️", requiredStates: ["Andaman & Nicobar"] },
  { id: "eco_warrior", name: "Ocean Guardian", desc: "Earned 1,000+ Eco-Points", icon: "🌿", pointsRequired: 1000 },
];

function PassportPage() {
  const { visitedStates, addVisitedState, ecoPoints, user } = useRoam();

  const handleToggleState = (st: string) => {
    if (!visitedStates.includes(st)) {
      addVisitedState(st);
      toast.success(`Marked ${st} as visited! +120 Eco-Points earned! 🎉`);
    } else {
      toast.info(`${st} is already stamped in your Coastal Passport!`);
    }
  };

  const level = Math.floor(ecoPoints / 500) + 1;
  const progressToNext = ((ecoPoints % 500) / 500) * 100;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <Trophy className="size-3.5" /> 12 Coastal States & UTs Master Passport
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Official Coastal Passport
        </h1>
        <p className="text-sm text-muted-foreground">
          Stamp visited coastal states, earn eco-points for sustainable travel choices, and unlock verified explorer badges across India's 7,516 km coastline.
        </p>
      </div>

      {/* Level & Points Banner */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-extrabold text-2xl shadow-xl">
              Lvl {level}
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {user ? user.name : "Coastal Voyager"}
              </h2>
              <p className="text-xs text-cyan-300 font-mono">
                {visitedStates.length} / {ALL_COASTAL_STATES.length} Coastal States & UTs Stamped
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex border-amber-500/30 text-amber-300 font-bold rounded-xl text-xs">
              <Link to="/gamification">
                <Trophy className="size-3.5 mr-1 text-amber-400" /> Full Gamification Hub →
              </Link>
            </Button>
            <div className="text-right">
              <span className="block text-xs font-mono text-muted-foreground uppercase">Eco-Points Balance</span>
              <strong className="text-3xl font-extrabold text-teal-400 flex items-center justify-end gap-1">
                <Leaf className="size-6 text-teal-400" /> <Counter value={ecoPoints} />
              </strong>
            </div>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted-foreground">Level {level} Progress</span>
            <span className="text-cyan-400 font-mono">{Math.round(progressToNext)}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-surface-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-500"
              style={{ width: `${progressToNext}%` }}
            />
          </div>
        </div>
      </div>

      {/* Visited Coastal States Stamp Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Globe className="size-5 text-cyan-400" /> Coastal States & UTs Passport Stamps
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_COASTAL_STATES.map((st) => {
            const isVisited = visitedStates.includes(st.name);
            return (
              <div
                key={st.name}
                onClick={() => handleToggleState(st.name)}
                className={`cursor-pointer rounded-2xl p-4 border transition-all duration-300 space-y-3 ${
                  isVisited
                    ? "glass-strong border-cyan-500/50 bg-cyan-950/20 shadow-lg shadow-cyan-950/40"
                    : "glass border-white/5 opacity-60 hover:opacity-100 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                    {st.code} ({st.km} km)
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isVisited ? "bg-emerald-500/20 text-emerald-300" : "bg-surface-2 text-muted-foreground"
                  }`}>
                    {isVisited ? "✓ STAMPED" : "+ Stamp"}
                  </span>
                </div>
                <div>
                  <strong className="text-base font-bold text-foreground block">{st.name}</strong>
                  <p className="text-xs text-muted-foreground">{st.beaches}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Unlocked Explorer Badges */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Award className="size-5 text-teal-400" /> Unlocked Badges & Achievements
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map((b) => {
            const isUnlocked = b.requiredStates
              ? b.requiredStates.every((s) => visitedStates.includes(s))
              : ecoPoints >= (b.pointsRequired ?? 0);

            return (
              <div
                key={b.id}
                className={`rounded-2xl p-4 border transition-all space-y-2 ${
                  isUnlocked
                    ? "glass-strong border-teal-500/40 bg-teal-950/20"
                    : "glass border-white/5 opacity-40"
                }`}
              >
                <div className="text-3xl">{b.icon}</div>
                <strong className="text-sm font-bold text-foreground block">{b.name}</strong>
                <p className="text-xs text-muted-foreground">{b.desc}</p>
                <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-teal-400">
                  {isUnlocked ? "UNLOCKED 🏆" : "LOCKED 🔒"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
