import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  Crown,
  Flame,
  Globe,
  HelpCircle,
  Info,
  Leaf,
  Lock,
  MapPin,
  RefreshCw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Tag,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui-kit/Counter";
import { DESTINATIONS } from "@/data/destinations";
import { INITIAL_DEALS } from "@/data/questsData";
import { useRoam } from "@/hooks/useRoam";
import {
  LEVEL_TITLES,
  gamificationService,
  getLevelTitle,
  xpForLevel,
} from "@/services/gamificationService";
import type { Destination } from "@/types";

export const Route = createFileRoute("/gamification")({
  head: () => ({
    meta: [
      { title: "Coastal Gamification Hub & Explorer Radar | RoamRadar" },
      {
        name: "description",
        content:
          "Level up your coastal explorer status, earn RoamPoints, simulate dynamic anti-overtourism rewards, stamp your 12-state passport, and unlock achievements.",
      },
    ],
  }),
  component: GamificationPage,
});

interface CoastalStateInfo {
  name: string;
  code: string;
  km: number;
  capitalCoast: string;
  keyBeaches: string;
  region: string;
}

const ALL_COASTAL_STATES: CoastalStateInfo[] = [
  { name: "Gujarat", code: "GJ", km: 1600, capitalCoast: "Dwarka / Somnath", keyBeaches: "Mandvi, Shivrajpur (Blue Flag), Diu", region: "West Coast" },
  { name: "Maharashtra", code: "MH", km: 720, capitalCoast: "Mumbai / Konkan", keyBeaches: "Tarkarli, Ganpatipule, Alibaug, Murud", region: "West Coast" },
  { name: "Goa", code: "GA", km: 160, capitalCoast: "Panaji", keyBeaches: "Agonda, Morjim, Palolem, Butterfly Beach", region: "West Coast" },
  { name: "Karnataka", code: "KA", km: 320, capitalCoast: "Karwar / Mangaluru", keyBeaches: "Gokarna, Malpe, Kudle, Om Beach", region: "West Coast" },
  { name: "Kerala", code: "KL", km: 590, capitalCoast: "Kochi / Thiruvananthapuram", keyBeaches: "Varkala, Marari, Kovalam, Bekal", region: "Malabar Coast" },
  { name: "Tamil Nadu", code: "TN", km: 1076, capitalCoast: "Chennai", keyBeaches: "Marina, Dhanushkodi, Mahabalipuram", region: "Coromandel Coast" },
  { name: "Andhra Pradesh", code: "AP", km: 974, capitalCoast: "Visakhapatnam", keyBeaches: "Rushikonda (Blue Flag), RK Beach, Suryalanka", region: "East Coast" },
  { name: "Odisha", code: "OD", km: 480, capitalCoast: "Puri / Konark", keyBeaches: "Golden Beach (Blue Flag), Chandipur, Gopalpur", region: "East Coast" },
  { name: "West Bengal", code: "WB", km: 210, capitalCoast: "Digha", keyBeaches: "Mandarmani, Bakkhali, Tajpur", region: "East Coast" },
  { name: "Andaman & Nicobar", code: "AN", km: 1912, capitalCoast: "Port Blair", keyBeaches: "Radhanagar (Blue Flag), Elephant, Kalapathar", region: "Island Territory" },
  { name: "Lakshadweep", code: "LD", km: 132, capitalCoast: "Kavaratti", keyBeaches: "Agatti Lagoon, Bangaram Atoll, Minicoy", region: "Island Territory" },
  { name: "Puducherry", code: "PY", km: 30, capitalCoast: "Puducherry Promenade", keyBeaches: "Eden Beach (Blue Flag), Paradise, Promenade", region: "UT Enclave" },
];

interface AchievementBadge {
  id: string;
  name: string;
  desc: string;
  category: "Regional" | "Conservation" | "Adventure" | "Community";
  icon: string;
  xpBonus: number;
  pointsBonus: number;
  unlockedCheck: (ctx: { visitedStates: string[]; points: number; gemsCount: number; impactScore: number }) => boolean;
  reqText: string;
}

const BADGES_LIST: AchievementBadge[] = [
  {
    id: "konkan_trailblazer",
    name: "Konkan Trailblazer",
    desc: "Explored the pristine Konkan shoreline across Maharashtra and Goa.",
    category: "Regional",
    icon: "🏖️",
    xpBonus: 500,
    pointsBonus: 300,
    unlockedCheck: ({ visitedStates }) => visitedStates.includes("Goa") && visitedStates.includes("Maharashtra"),
    reqText: "Stamp both Goa & Maharashtra in Coastal Passport",
  },
  {
    id: "malabar_guardian",
    name: "Malabar Guardian",
    desc: "Explored Kerala's backwater-fringed coasts and Karnataka's temple beaches.",
    category: "Regional",
    icon: "🌴",
    xpBonus: 500,
    pointsBonus: 300,
    unlockedCheck: ({ visitedStates }) => visitedStates.includes("Kerala") && visitedStates.includes("Karnataka"),
    reqText: "Stamp both Kerala & Karnataka in Coastal Passport",
  },
  {
    id: "coromandel_pioneer",
    name: "Coromandel Pioneer",
    desc: "Traversed the historic Coromandel shores of Tamil Nadu and Andhra Pradesh.",
    category: "Regional",
    icon: "🌅",
    xpBonus: 600,
    pointsBonus: 350,
    unlockedCheck: ({ visitedStates }) => visitedStates.includes("Tamil Nadu") && visitedStates.includes("Andhra Pradesh"),
    reqText: "Stamp Tamil Nadu & Andhra Pradesh in Coastal Passport",
  },
  {
    id: "island_navigator",
    name: "Island Atoll Navigator",
    desc: "Voyaged to remote archipelagos of Andaman & Nicobar or Lakshadweep.",
    category: "Adventure",
    icon: "🏝️",
    xpBonus: 800,
    pointsBonus: 500,
    unlockedCheck: ({ visitedStates }) => visitedStates.includes("Andaman & Nicobar") || visitedStates.includes("Lakshadweep"),
    reqText: "Stamp Andaman & Nicobar or Lakshadweep",
  },
  {
    id: "ocean_guardian",
    name: "Ocean Guardian",
    desc: "Achieved an exemplary Impact Score of 85+ by prioritizing low-crowd and eco-certified stays.",
    category: "Conservation",
    icon: "🌿",
    xpBonus: 450,
    pointsBonus: 250,
    unlockedCheck: ({ impactScore }) => impactScore >= 85,
    reqText: "Maintain an Eco Impact Score of 85/100 or above",
  },
  {
    id: "crowd_balancer",
    name: "Over-Tourism Avenger",
    desc: "Earned over 1,000 RoamPoints by actively diverting travel from congested shorelines.",
    category: "Conservation",
    icon: "🛡️",
    xpBonus: 700,
    pointsBonus: 400,
    unlockedCheck: ({ points }) => points >= 1000,
    reqText: "Accumulate 1,000+ RoamPoints in your Points Bank",
  },
  {
    id: "secret_cove_master",
    name: "Secret Cove Cartographer",
    desc: "Submitted and verified 3+ community hidden gems across Indian coastlines.",
    category: "Community",
    icon: "💎",
    xpBonus: 600,
    pointsBonus: 350,
    unlockedCheck: ({ gemsCount }) => gemsCount >= 3,
    reqText: "Contribute or verify 3+ Coastal Hidden Gems",
  },
  {
    id: "blue_flag_champion",
    name: "Blue Flag Connoisseur",
    desc: "Explored international Blue Flag certified sustainable beaches in India.",
    category: "Conservation",
    icon: "🌊",
    xpBonus: 400,
    pointsBonus: 200,
    unlockedCheck: ({ visitedStates }) => visitedStates.includes("Gujarat") || visitedStates.includes("Odisha") || visitedStates.includes("Puducherry"),
    reqText: "Stamp a Blue Flag host state (Gujarat, Odisha, or Puducherry)",
  },
];

interface LeaderboardEntry {
  rank: number;
  name: string;
  title: string;
  level: number;
  xp: number;
  statesCount: number;
  points: number;
  impactScore: number;
  avatar: string;
  isCurrentUser?: boolean;
}

const LEADERBOARD_DATA: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Pooja V. Nair",
    title: "RoamRadar Legend",
    level: 28,
    xp: 9420,
    statesCount: 11,
    points: 4890,
    impactScore: 98,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
  },
  {
    rank: 2,
    name: "Vikramaditya Sen",
    title: "Master Voyager",
    level: 24,
    xp: 7850,
    statesCount: 9,
    points: 3920,
    impactScore: 94,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
  },
  {
    rank: 3,
    name: "Ananya Deshmukh",
    title: "Coastal Guardian",
    level: 19,
    xp: 5930,
    statesCount: 7,
    points: 2980,
    impactScore: 91,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
  },
  {
    rank: 4,
    name: "Aarav Sharma (You)",
    title: "Explorer III",
    level: 12,
    xp: 2850,
    statesCount: 4,
    points: 1240,
    impactScore: 87,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    isCurrentUser: true,
  },
  {
    rank: 5,
    name: "Karan Johal",
    title: "Ocean Ambassador",
    level: 14,
    xp: 2790,
    statesCount: 5,
    points: 1180,
    impactScore: 83,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
  },
  {
    rank: 6,
    name: "Meera Krishnan",
    title: "Hidden Gem Hunter",
    level: 10,
    xp: 2410,
    statesCount: 4,
    points: 1050,
    impactScore: 88,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
  },
  {
    rank: 7,
    name: "Rohan Sengupta",
    title: "Marine Guardian",
    level: 8,
    xp: 1920,
    statesCount: 3,
    points: 840,
    impactScore: 79,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80",
  },
];

const LEVEL_PERKS = [
  { level: 1, title: "New Explorer", perk: "Access to 35+ Coastal Radar Destinations & Live Wave Alerts" },
  { level: 5, title: "Coastal Explorer", perk: "Unlock Offline Geo-Coordinates & High-Tide Push Notifications" },
  { level: 10, title: "Hidden Gem Hunter", perk: "Unlock Community Secret Beach GPS Pins & Verification Voting" },
  { level: 15, title: "Ocean Ambassador", perk: "Exclusive 25% Off Partner Eco-Resorts & Priority Guide Hotline" },
  { level: 20, title: "Coastal Guardian", perk: "Verified Indian Coastline Ambassador Badge + Early Access Features" },
  { level: 30, title: "RoamRadar Legend", perk: "Lifetime 35% Partner Network Vouchers + Hall of Fame Immortality" },
];

function GamificationPage() {
  const {
    user,
    visitedStates,
    addVisitedState,
    addXpAndPoints,
    quests,
    completeQuest,
    hiddenGems,
    redeemDeal,
    redeemedDeals,
  } = useRoam();

  // Active Tab State
  const [activeTab, setActiveTab] = useState<
    "overview" | "simulator" | "quests" | "badges" | "passport" | "leaderboard" | "store"
  >("overview");

  // Daily Streak State
  const [streakClaimed, setStreakClaimed] = useState(false);
  const streakDays = 6;

  // Simulator State
  const [simCrowdScore, setSimCrowdScore] = useState(78); // higher = less crowded
  const [simEcoScore, setSimEcoScore] = useState(85);
  const [simIsHidden, setSimIsHidden] = useState(true);
  const [simIsCrowdDiverted, setSimIsCrowdDiverted] = useState(true);
  const [selectedPresetId, setSelectedPresetId] = useState<string>("agonda");

  // Badge Filter State
  const [badgeFilter, setBadgeFilter] = useState<"all" | "unlocked" | "locked">("all");

  // User stats calculations
  const userLevel = user?.level ?? 12;
  const userXp = user?.xp ?? 2850;
  const nextXp = user?.nextLevelXp ?? 3500;
  const userPoints = user?.roamPoints ?? 1240;
  const userImpact = user?.impactScore ?? 87;
  const userTitle = user?.title ?? getLevelTitle(userLevel);

  const prevLevelXp = xpForLevel(Math.max(1, userLevel - 1));
  const currentLevelRange = Math.max(100, nextXp - prevLevelXp);
  const currentLevelProgress = Math.max(0, userXp - prevLevelXp);
  const levelProgressPct = Math.min(100, Math.max(5, Math.round((currentLevelProgress / currentLevelRange) * 100)));

  // Calculate India Coastline Stamped Km
  const totalCoastlineKm = 7516;
  const stampedKm = useMemo(() => {
    return ALL_COASTAL_STATES.filter((s) => visitedStates.includes(s.name)).reduce(
      (sum, s) => sum + s.km,
      0
    );
  }, [visitedStates]);
  const coastlinePct = Math.min(100, Math.round((stampedKm / totalCoastlineKm) * 100));

  // Dynamic Reward Simulator calculation
  const simResult = useMemo(() => {
    const dummyDest: Partial<Destination> = {
      id: "sim-dest",
      name: "Simulated Shoreline",
      crowdScore: simCrowdScore,
      ecoScore: simEcoScore,
      tourismPressure: 100 - simCrowdScore,
      isHidden: simIsHidden,
    };
    return gamificationService.calculateDynamicReward(
      dummyDest as Destination,
      simIsCrowdDiverted
    );
  }, [simCrowdScore, simEcoScore, simIsHidden, simIsCrowdDiverted]);

  const handleApplyPreset = (destId: string) => {
    setSelectedPresetId(destId);
    const found = DESTINATIONS.find((d) => d.id === destId);
    if (found) {
      setSimCrowdScore(found.crowdScore);
      setSimEcoScore(found.ecoScore);
      setSimIsHidden(Boolean(found.flags?.includes("h")));
      setSimIsCrowdDiverted(found.crowdScore > 75);
    }
  };

  const handleClaimDailyCheckIn = () => {
    if (streakClaimed) {
      toast.info("You already claimed your Daily Voyager Check-in today! Return tomorrow.");
      return;
    }
    setStreakClaimed(true);
    addXpAndPoints(150, 100, "DAILY STREAK BONUS! 🔥", `Day ${streakDays + 1} Coastal Check-in streak claimed!`);
    toast.success(`Streak extended to Day ${streakDays + 1}! Earned +150 XP & +100 RoamPoints! 🎉`);
  };

  const handleClaimSimulatedMission = () => {
    addXpAndPoints(
      simResult.xp,
      simResult.points,
      "DYNAMIC COASTAL MISSION REWARD! 🌊",
      `Dynamic Anti-Overtourism Mission: ${simResult.xp} XP & ${simResult.points} 💎 awarded!`
    );
  };

  const handleStampState = (stateName: string) => {
    if (visitedStates.includes(stateName)) {
      toast.info(`${stateName} is already stamped in your Coastal Passport! 🗺️`);
      return;
    }
    addVisitedState(stateName);
  };

  // Badge unlock checks
  const checkedBadges = useMemo(() => {
    return BADGES_LIST.map((b) => ({
      ...b,
      isUnlocked: b.unlockedCheck({
        visitedStates,
        points: userPoints,
        gemsCount: hiddenGems.length,
        impactScore: userImpact,
      }),
    }));
  }, [visitedStates, userPoints, hiddenGems.length, userImpact]);

  const unlockedCount = checkedBadges.filter((b) => b.isUnlocked).length;

  const filteredBadges = checkedBadges.filter((b) => {
    if (badgeFilter === "unlocked") return b.isUnlocked;
    if (badgeFilter === "locked") return !b.isUnlocked;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* 1. HERO & COMMAND HEADER */}
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 size-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          {/* User Bio & Level Avatar */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative">
              <div className="flex size-20 sm:size-24 items-center justify-center rounded-3xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-300 text-slate-950 font-black text-3xl sm:text-4xl shadow-2xl shadow-cyan-500/30">
                {user?.name?.charAt(0) ?? "A"}
              </div>
              <span className="absolute -bottom-2 -right-2 rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-mono font-black text-slate-950 shadow-md border-2 border-slate-950">
                Lv {userLevel}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/20">
                  {userTitle}
                </span>
                <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-mono font-semibold text-amber-300 border border-amber-500/20 flex items-center gap-1">
                  <Flame className="size-3 text-amber-400 fill-amber-400" /> {streakDays}-Day Streak
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                {user?.name ?? "Coastal Explorer"}
              </h1>
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <span>Rank #4 India</span> • <span>{visitedStates.length} / 12 States Stamped</span> • <span>{unlockedCount} Badges Unlocked</span>
              </p>
            </div>
          </div>

          {/* Quick Metrics & Daily Streak CTA */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="rounded-2xl bg-surface-2/80 border border-cyan-500/20 p-3 sm:p-4 text-center min-w-[100px]">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">RoamPoints</span>
              <strong className="text-xl sm:text-2xl font-black text-cyan-300 flex items-center justify-center gap-1">
                <Sparkles className="size-4 text-cyan-400" /> <Counter value={userPoints} /> 💎
              </strong>
            </div>

            <div className="rounded-2xl bg-surface-2/80 border border-teal-500/20 p-3 sm:p-4 text-center min-w-[100px]">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">Eco Impact</span>
              <strong className="text-xl sm:text-2xl font-black text-teal-400 flex items-center justify-center gap-1">
                <Leaf className="size-4 text-teal-400" /> {userImpact}/100
              </strong>
            </div>

            <Button
              onClick={handleClaimDailyCheckIn}
              variant={streakClaimed ? "outline" : "ocean"}
              className={`rounded-2xl font-bold text-xs h-auto py-3.5 px-4 shadow-lg transition-all ${
                streakClaimed ? "border-emerald-500/30 text-emerald-300 bg-emerald-950/20" : ""
              }`}
            >
              <Flame className={`size-4 mr-1.5 ${streakClaimed ? "text-emerald-400" : "text-amber-400 fill-amber-400"}`} />
              {streakClaimed ? "Streak Claimed ✓" : "Daily Check-in (+150 XP)"}
            </Button>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="space-y-2 pt-2 relative z-10">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted-foreground flex items-center gap-1.5">
              <Zap className="size-3.5 text-amber-400" /> Level {userLevel} Progress towards Level {userLevel + 1} ({getLevelTitle(userLevel + 1)})
            </span>
            <span className="font-mono text-cyan-400 font-bold">
              {userXp} / {nextXp} XP ({levelProgressPct}%)
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-950 overflow-hidden border border-white/10 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-400 via-cyan-400 to-amber-300 transition-all duration-700 ease-out shadow-lg shadow-cyan-500/30"
              style={{ width: `${levelProgressPct}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
            <span>{nextXp - userXp} XP needed for next rank</span>
            <span>Next Rank: Level {userLevel + 1} ({getLevelTitle(userLevel + 1)})</span>
          </div>
        </div>
      </div>

      {/* 2. TABBED NAVIGATION BAR */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-border/60 scrollbar-none">
        {[
          { id: "overview", label: "🌟 Overview & Journey", count: `Lv ${userLevel}` },
          { id: "simulator", label: "🧮 Dynamic Reward Engine", badge: "Live AI" },
          { id: "quests", label: "🎯 Coastal Quests", count: `${quests.filter((q) => !q.isCompleted).length} Active` },
          { id: "badges", label: "🏆 Badges & Lore", count: `${unlockedCount}/${checkedBadges.length}` },
          { id: "passport", label: "🗺️ 12-State Passport", count: `${visitedStates.length}/12` },
          { id: "leaderboard", label: "🥇 Hall of Fame", badge: "#4 India" },
          { id: "store", label: "💎 Points Store", count: `${INITIAL_DEALS.length} Perks` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              activeTab === tab.id
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 scale-[1.02]"
                : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
            }`}
          >
            <span>{tab.label}</span>
            {tab.count && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  activeTab === tab.id ? "bg-slate-950/20 text-slate-950 font-black" : "bg-surface-2 text-cyan-300 border border-white/5"
                }`}
              >
                {tab.count}
              </span>
            )}
            {tab.badge && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  activeTab === tab.id ? "bg-slate-950/20 text-slate-950 font-black" : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* 3. TAB CONTENT AREAS */}

      {/* TAB A: OVERVIEW & EXPLORER JOURNEY */}
      {activeTab === "overview" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Key Metric Highlights Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-strong rounded-2xl p-5 border border-cyan-500/20 space-y-2">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block flex items-center justify-between">
                Coastline Stamped <span>{coastlinePct}%</span>
              </span>
              <strong className="text-2xl font-black text-foreground block">
                {stampedKm.toLocaleString()} <span className="text-xs font-normal text-muted-foreground">/ 7,516 km</span>
              </strong>
              <div className="h-1.5 w-full rounded-full bg-surface-2 overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${coastlinePct}%` }} />
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-5 border border-amber-500/20 space-y-2">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block flex items-center justify-between">
                Active Roam Quests <span>{quests.filter((q) => q.isCompleted).length} Completed</span>
              </span>
              <strong className="text-2xl font-black text-amber-300 block">
                {quests.filter((q) => !q.isCompleted).length} Available
              </strong>
              <span className="text-[11px] text-muted-foreground block">+1,250 XP waiting to be claimed</span>
            </div>

            <div className="glass-strong rounded-2xl p-5 border border-teal-500/20 space-y-2">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block flex items-center justify-between">
                Over-Tourism Defense <span>High Impact</span>
              </span>
              <strong className="text-2xl font-black text-teal-400 block">
                92% Diverted
              </strong>
              <span className="text-[11px] text-muted-foreground block">Shifted 4 visits away from crowded Baga & Calangute</span>
            </div>

            <div className="glass-strong rounded-2xl p-5 border border-purple-500/20 space-y-2">
              <span className="text-[10px] font-mono uppercase text-muted-foreground block flex items-center justify-between">
                Community Gems <span>Rank 4</span>
              </span>
              <strong className="text-2xl font-black text-purple-300 block">
                {hiddenGems.length} Discovered
              </strong>
              <span className="text-[11px] text-muted-foreground block">3 Community Verifications contributed</span>
            </div>
          </div>

          {/* Level Roadmap Journey */}
          <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Crown className="size-5 text-amber-400" /> Explorer Level Progression & Roadmap
                </h3>
                <p className="text-xs text-muted-foreground">
                  Earn XP by stamping states, completing dynamic anti-overtourism quests, and submitting secret beaches.
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                Current: Level {userLevel} ({userTitle})
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LEVEL_PERKS.map((tier) => {
                const isReached = userLevel >= tier.level;
                return (
                  <div
                    key={tier.level}
                    className={`rounded-2xl p-4 border transition-all space-y-2 ${
                      isReached
                        ? "glass-strong border-emerald-500/40 bg-emerald-950/10 shadow-lg shadow-emerald-950/20"
                        : "glass border-white/5 opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                          isReached ? "bg-emerald-500/20 text-emerald-300" : "bg-surface-2 text-muted-foreground"
                        }`}
                      >
                        Level {tier.level}
                      </span>
                      <span className="text-xs font-bold text-muted-foreground">
                        {isReached ? "✓ UNLOCKED" : <Lock className="size-3.5 inline text-muted-foreground" />}
                      </span>
                    </div>
                    <strong className="text-sm font-bold text-foreground block">{tier.title}</strong>
                    <p className="text-xs text-muted-foreground leading-relaxed">{tier.perk}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Pillar Eco Impact Breakdown Card */}
          <div className="glass-strong rounded-3xl border border-teal-500/30 p-6 sm:p-8 space-y-6 bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase text-teal-400 font-bold flex items-center gap-1.5">
                  <Leaf className="size-4 text-teal-400" /> RoamRadar 4-Pillar Impact Model
                </span>
                <h3 className="text-xl font-bold text-foreground mt-1">Your Coastal Eco-Footprint Telemetry</h3>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black text-teal-400">{userImpact}/100</span>
                <span className="text-xs text-muted-foreground block">Verified Sustainable Voyager</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Crowd Balancing</span>
                  <span className="text-cyan-400 font-mono">92/100</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: "92%" }} />
                </div>
                <p className="text-[11px] text-muted-foreground">Preferring off-peak hours & low crowd shores</p>
              </div>

              <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Certified Stays</span>
                  <span className="text-teal-400 font-mono">88/100</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                  <div className="h-full bg-teal-400 rounded-full" style={{ width: "88%" }} />
                </div>
                <p className="text-[11px] text-muted-foreground">Staying at eco-huts with zero plastic waste</p>
              </div>

              <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Local Economy</span>
                  <span className="text-amber-400 font-mono">84/100</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: "84%" }} />
                </div>
                <p className="text-[11px] text-muted-foreground">Dining at family-run coastal eateries</p>
              </div>

              <div className="rounded-2xl bg-surface-2 p-4 border border-white/5 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Community Verifications</span>
                  <span className="text-purple-400 font-mono">85/100</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full" style={{ width: "85%" }} />
                </div>
                <p className="text-[11px] text-muted-foreground">Validating rip current warnings and cove pins</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB B: DYNAMIC REWARD SIMULATOR & OVER-TOURISM ENGINE */}
      {activeTab === "simulator" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/20">
              <Sliders className="size-3.5" /> Proprietary Multi-Criteria Linear Multiplier
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
              Dynamic Anti-Overtourism Reward Engine
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              RoamRadar uses real-time crowd telemetry and ecological pressure indices to dynamically reward travelers who protect India&apos;s coastline. Test the live algorithm below!
            </p>
          </div>

          {/* Algorithm Formula Card */}
          <div className="glass-strong rounded-2xl border border-cyan-500/30 p-4 sm:p-6 bg-slate-950/80 font-mono text-xs text-muted-foreground space-y-2">
            <div className="flex items-center justify-between text-cyan-400 font-bold border-b border-border/40 pb-2">
              <span className="flex items-center gap-2">
                <Info className="size-4" /> Live Formula Breakdown
              </span>
              <span>Reward = Base × H × CB × S × Decay × Bonus</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 text-[11px]">
              <div>
                <span className="text-muted-foreground block">Base XP</span>
                <strong className="text-foreground">100 XP</strong>
              </div>
              <div>
                <span className="text-muted-foreground block">Hidden Multiplier</span>
                <strong className="text-cyan-300">{simResult.breakdown.hiddennessMultiplier}x</strong>
              </div>
              <div>
                <span className="text-muted-foreground block">Crowd Balance</span>
                <strong className="text-teal-300">{simResult.breakdown.crowdBalanceMultiplier}x</strong>
              </div>
              <div>
                <span className="text-muted-foreground block">Eco Multiplier</span>
                <strong className="text-amber-300">{simResult.breakdown.sustainabilityMultiplier}x</strong>
              </div>
              <div>
                <span className="text-muted-foreground block">Decay Factor</span>
                <strong className={simResult.breakdown.decayFactor < 1 ? "text-rose-400" : "text-emerald-400"}>
                  {simResult.breakdown.decayFactor}x
                </strong>
              </div>
            </div>
          </div>

          {/* Interactive Controls & Output Grid */}
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left: Interactive Controls (7 cols) */}
            <div className="lg:col-span-7 glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <Sliders className="size-4 text-cyan-400" /> Scenario Controls
                </h3>
                {/* Destination Presets */}
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-muted-foreground text-[10px]">Presets:</span>
                  {[
                    { id: "baga", label: "Baga (Crowded)" },
                    { id: "agonda", label: "Agonda (Quiet)" },
                    { id: "marari", label: "Marari (Eco)" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleApplyPreset(p.id)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                        selectedPresetId === p.id
                          ? "bg-cyan-500 text-slate-950"
                          : "bg-surface-2 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Crowd Score */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Crowd Score (Higher = Less Crowded Shoreline)</span>
                  <span className="font-mono text-cyan-400 font-bold">{simCrowdScore}/100</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="99"
                  value={simCrowdScore}
                  onChange={(e) => setSimCrowdScore(Number(e.target.value))}
                  className="w-full accent-cyan-400 h-2 bg-surface-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                  <span className="text-rose-400">Overcrowded (10)</span>
                  <span className="text-amber-400">Moderate (50)</span>
                  <span className="text-emerald-400">Secluded (99)</span>
                </div>
              </div>

              {/* Slider 2: Eco Score */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Destination Eco & Cleanliness Score</span>
                  <span className="font-mono text-teal-400 font-bold">{simEcoScore}/100</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={simEcoScore}
                  onChange={(e) => setSimEcoScore(Number(e.target.value))}
                  className="w-full accent-teal-400 h-2 bg-surface-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                  <span>Standard Beach (20)</span>
                  <span className="text-teal-400">Blue Flag / Marine Protected (100)</span>
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div
                  onClick={() => setSimIsHidden((v) => !v)}
                  className={`cursor-pointer rounded-2xl p-4 border transition-all space-y-1 ${
                    simIsHidden ? "border-cyan-500/50 bg-cyan-950/20" : "border-white/5 bg-surface-2 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Hidden Cove?</span>
                    <span className="font-mono text-cyan-400">{simIsHidden ? "YES (2.2x)" : "NO (1.2x)"}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Lesser-known beach or secret trail</p>
                </div>

                <div
                  onClick={() => setSimIsCrowdDiverted((v) => !v)}
                  className={`cursor-pointer rounded-2xl p-4 border transition-all space-y-1 ${
                    simIsCrowdDiverted ? "border-teal-500/50 bg-teal-950/20" : "border-white/5 bg-surface-2 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Diverted Trip?</span>
                    <span className="font-mono text-teal-400">{simIsCrowdDiverted ? "+50% Bonus" : "Standard"}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">User chose quiet shore over red alert beach</p>
                </div>
              </div>
            </div>

            {/* Right: Real-Time Calculated Output (5 cols) */}
            <div className="lg:col-span-5 glass-strong rounded-3xl border border-cyan-500/30 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/30">
              <div className="space-y-4">
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                  Simulated Outcome Telemetry
                </span>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-surface-2 p-4 border border-amber-500/20 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground block font-mono">Calculated Reward XP</span>
                      <strong className="text-3xl font-black text-amber-400">+{simResult.xp} XP</strong>
                    </div>
                    <Zap className="size-8 text-amber-400/80" />
                  </div>

                  <div className="rounded-2xl bg-surface-2 p-4 border border-cyan-500/20 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground block font-mono">RoamPoints Earned</span>
                      <strong className="text-3xl font-black text-cyan-300">+{simResult.points} 💎</strong>
                    </div>
                    <Sparkles className="size-8 text-cyan-400/80" />
                  </div>

                  <div className="rounded-2xl bg-surface-2 p-4 border border-teal-500/20 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground block font-mono">Impact Score Bonus</span>
                      <strong className="text-2xl font-black text-teal-400">+{simResult.impactScoreBonus} Pts</strong>
                    </div>
                    <Leaf className="size-8 text-teal-400/80" />
                  </div>
                </div>

                {/* Over-tourism Decay Warning Notice if applicable */}
                {simResult.decayNotice ? (
                  <div className="rounded-2xl bg-rose-950/30 border border-rose-500/40 p-3.5 text-xs text-rose-300 space-y-1">
                    <strong className="font-bold flex items-center gap-1.5 text-rose-400">
                      <ShieldAlert className="size-4" /> Tourism Pressure Decay Active
                    </strong>
                    <p className="text-[11px] leading-relaxed">{simResult.decayNotice}</p>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-3.5 text-xs text-emerald-300 space-y-1">
                    <strong className="font-bold flex items-center gap-1.5 text-emerald-400">
                      <ShieldCheck className="size-4" /> Sustainable Equilibrium
                    </strong>
                    <p className="text-[11px]">Destination pressure is balanced. 100% full rewards unlocked.</p>
                  </div>
                )}
              </div>

              <Button
                onClick={handleClaimSimulatedMission}
                variant="ocean"
                className="w-full font-bold text-xs rounded-xl py-3.5 shadow-xl"
              >
                Claim This Simulated Reward (+{simResult.xp} XP & +{simResult.points} 💎) →
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* TAB C: COASTAL QUESTS & MISSIONS */}
      {activeTab === "quests" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground flex items-center gap-2">
                <Target className="size-6 text-amber-400" /> Active Dynamic Quests
              </h2>
              <p className="text-xs text-muted-foreground">
                Quests dynamically refresh based on coastal satellite footfall, monsoon marine alerts, and village economy needs.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
              {quests.filter((q) => q.isCompleted).length} / {quests.length} Completed
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {quests.map((q) => {
              const isDone = q.isCompleted;
              const pct = Math.round((q.progress / q.total) * 100);

              return (
                <div
                  key={q.id}
                  className={`glass-strong rounded-3xl border p-6 space-y-5 transition-all shadow-xl ${
                    isDone ? "border-emerald-500/40 bg-emerald-950/15" : "border-cyan-500/20 hover:border-cyan-500/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-surface-2 text-3xl border border-white/10 shrink-0 shadow-lg">
                        {q.icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                          {q.category} Mission
                        </span>
                        <h3 className="text-lg font-bold text-foreground leading-snug">{q.title}</h3>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-bold text-amber-400 flex items-center justify-end gap-1">
                        <Zap className="size-3.5 text-amber-400" /> +{q.rewardXp} XP
                      </span>
                      <span className="text-xs font-mono font-bold text-cyan-300 flex items-center justify-end gap-1 mt-0.5">
                        <Sparkles className="size-3.5 text-cyan-400" /> +{q.rewardPoints} 💎
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{q.description}</p>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span className="text-muted-foreground">Mission Progress</span>
                      <span className="font-mono text-cyan-400">{q.progress} / {q.total} ({pct}%)</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-surface-2 overflow-hidden border border-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <Button
                    variant={isDone ? "outline" : "ocean"}
                    size="sm"
                    disabled={isDone}
                    onClick={() => completeQuest(q.id)}
                    className={`w-full font-bold rounded-xl text-xs py-2.5 ${
                      isDone ? "border-emerald-500/40 text-emerald-300" : ""
                    }`}
                  >
                    {isDone ? "✓ MISSION COMPLETED" : "Claim Mission Progress →"}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB D: BADGES & ACHIEVEMENTS */}
      {activeTab === "badges" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground flex items-center gap-2">
                <Award className="size-6 text-amber-400" /> Explorer Badges & Lore
              </h2>
              <p className="text-xs text-muted-foreground">
                Unlock exclusive coastal achievements by traversing regional shorelines and defending marine ecosystems.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 bg-surface-2 p-1 rounded-xl border border-white/5">
              {(["all", "unlocked", "locked"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setBadgeFilter(filter)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-all ${
                    badgeFilter === filter ? "bg-cyan-500 text-slate-950 font-black" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBadges.map((b) => (
              <div
                key={b.id}
                className={`rounded-3xl p-5 border transition-all duration-300 space-y-3 relative overflow-hidden ${
                  b.isUnlocked
                    ? "glass-strong border-amber-500/40 bg-gradient-to-b from-slate-900 to-amber-950/20 shadow-xl shadow-amber-950/20"
                    : "glass border-white/5 opacity-50 hover:opacity-80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-surface-2 text-3xl shadow-inner border border-white/10">
                    {b.icon}
                  </div>
                  <span
                    className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full ${
                      b.isUnlocked ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" : "bg-surface-2 text-muted-foreground"
                    }`}
                  >
                    {b.isUnlocked ? "UNLOCKED 🏆" : "LOCKED 🔒"}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">{b.category}</span>
                  <h3 className="text-base font-bold text-foreground">{b.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
                </div>

                <div className="pt-2 border-t border-border/40 text-[11px] text-muted-foreground space-y-1">
                  <span className="block font-semibold text-foreground/80">Requirement:</span>
                  <p className="text-[10px] font-mono text-cyan-300">{b.reqText}</p>
                  <div className="flex justify-between font-mono pt-1 text-[10px]">
                    <span className="text-amber-400">+{b.xpBonus} XP</span>
                    <span className="text-cyan-300">+{b.pointsBonus} 💎</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB E: 12-STATE COASTAL PASSPORT */}
      {activeTab === "passport" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground flex items-center gap-2">
                <Globe className="size-6 text-cyan-400" /> India&apos;s 12 Coastal States & UTs Master Passport
              </h2>
              <p className="text-xs text-muted-foreground">
                Stamp every state along India&apos;s 7,516 km shoreline to earn +250 XP and +120 RoamPoints per stamp!
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-muted-foreground uppercase block">Coastline Coverage</span>
              <strong className="text-lg font-black text-cyan-300 font-mono">
                {stampedKm.toLocaleString()} km ({coastlinePct}%)
              </strong>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_COASTAL_STATES.map((st) => {
              const isStamped = visitedStates.includes(st.name);

              return (
                <div
                  key={st.name}
                  onClick={() => handleStampState(st.name)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 space-y-3 ${
                    isStamped
                      ? "glass-strong border-cyan-500/60 bg-gradient-to-br from-slate-900 to-cyan-950/40 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/30"
                      : "glass border-white/5 opacity-60 hover:opacity-100 hover:border-cyan-500/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      {st.code} • {st.km} km
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isStamped ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-surface-2 text-muted-foreground"
                      }`}
                    >
                      {isStamped ? "✓ STAMPED" : "+ Stamp State"}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase block">{st.region}</span>
                    <strong className="text-base font-bold text-foreground block">{st.name}</strong>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{st.keyBeaches}</p>
                  </div>

                  <div className="text-[10px] font-mono text-cyan-300 pt-1 border-t border-border/40 flex justify-between">
                    <span>Capital Hub: {st.capitalCoast}</span>
                    <span className="text-amber-400">+250 XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB F: LEADERBOARD / HALL OF FAME */}
      {activeTab === "leaderboard" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-bold text-amber-300 border border-amber-500/20">
              <Trophy className="size-3.5" /> All-India Explorer Standings
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground">
              Coastal Voyagers Hall of Fame
            </h2>
            <p className="text-xs text-muted-foreground">
              Rankings refresh every 24 hours based on total verified XP, states stamped, and eco-impact score.
            </p>
          </div>

          <div className="glass-strong rounded-3xl border border-cyan-500/20 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-2/80 border-b border-border/60 text-muted-foreground font-mono uppercase text-[10px]">
                  <tr>
                    <th className="py-3.5 px-4">Rank</th>
                    <th className="py-3.5 px-4">Voyager</th>
                    <th className="py-3.5 px-4">Tier & Level</th>
                    <th className="py-3.5 px-4">States Stamped</th>
                    <th className="py-3.5 px-4">Impact Score</th>
                    <th className="py-3.5 px-4 text-right">Total XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {LEADERBOARD_DATA.map((entry) => (
                    <tr
                      key={entry.rank}
                      className={`transition-colors hover:bg-surface-2/60 ${
                        entry.isCurrentUser ? "bg-cyan-950/30 font-bold border-l-4 border-l-cyan-400" : ""
                      }`}
                    >
                      <td className="py-4 px-4 font-mono font-extrabold">
                        {entry.rank === 1 && <span className="text-lg">🥇</span>}
                        {entry.rank === 2 && <span className="text-lg">🥈</span>}
                        {entry.rank === 3 && <span className="text-lg">🥉</span>}
                        {entry.rank > 3 && <span className="text-muted-foreground">#{entry.rank}</span>}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={entry.avatar}
                            alt={entry.name}
                            className="size-8 rounded-full object-cover border border-cyan-500/30"
                          />
                          <div>
                            <span className="font-bold text-foreground block">{entry.name}</span>
                            {entry.isCurrentUser && (
                              <span className="text-[10px] text-cyan-300 font-mono">You • Active Session</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-xs text-foreground block font-semibold">{entry.title}</span>
                        <span className="text-[10px] font-mono text-amber-400">Lv {entry.level}</span>
                      </td>
                      <td className="py-4 px-4 font-mono text-cyan-300">
                        {entry.statesCount} / 12 States
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-teal-400 font-bold flex items-center gap-1">
                          <Leaf className="size-3 text-teal-400" /> {entry.impactScore}/100
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-mono font-extrabold text-foreground text-sm">
                        {entry.xp.toLocaleString()} XP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB G: ROAMPOINTS STORE & PERKS */}
      {activeTab === "store" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground flex items-center gap-2">
                <Sparkles className="size-6 text-cyan-400" /> RoamPoints Rewards Store & Vouchers
              </h2>
              <p className="text-xs text-muted-foreground">
                Redeem your earned RoamPoints for partner eco-stays, certified diving sessions, and local dining experiences.
              </p>
            </div>
            <div className="rounded-2xl bg-cyan-950/40 border border-cyan-500/30 px-4 py-2 text-right">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">Available Balance</span>
              <strong className="text-xl font-black text-cyan-300">{userPoints} 💎 RoamPoints</strong>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INITIAL_DEALS.map((deal) => {
              const isRedeemed = redeemedDeals.includes(deal.id);
              const canAfford = userPoints >= deal.pointsRequired;

              return (
                <div
                  key={deal.id}
                  className="glass-strong rounded-2xl border border-cyan-500/20 p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                        {deal.discountText}
                      </span>
                      <span className="font-mono text-amber-400 font-extrabold">{deal.pointsRequired} 💎</span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground leading-snug">{deal.title}</h3>
                    <p className="text-xs text-muted-foreground">{deal.businessName} ({deal.location})</p>
                    <p className="text-[11px] text-muted-foreground/80 leading-relaxed">{deal.description}</p>
                  </div>

                  <Button
                    variant={isRedeemed ? "outline" : "ocean"}
                    size="sm"
                    disabled={isRedeemed || !canAfford}
                    onClick={() => redeemDeal(deal)}
                    className="w-full text-xs font-bold rounded-xl py-2.5"
                  >
                    {isRedeemed ? `UNLOCKED (${deal.code})` : !canAfford ? "Insufficient Points" : "Redeem Voucher"}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
