import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AppNotification,
  Booking,
  Deal,
  HiddenGem,
  Itinerary,
  PreferenceKey,
  Quest,
  Review,
  UserProfile,
  UserPreferences,
} from "@/types";
import { HIDDEN_GEMS } from "@/data/hiddenGemsData";
import { INITIAL_QUESTS, INITIAL_DEALS } from "@/data/questsData";
import { getLevelTitle, xpForLevel } from "@/services/gamificationService";
import { toast } from "sonner";

const DEFAULT_PROFILE: UserProfile = {
  id: "user-1",
  name: "Aarav Sharma",
  email: "aarav.explorer@roamradar.io",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  level: 12,
  title: "Explorer III",
  xp: 2850,
  nextLevelXp: 3500,
  roamPoints: 1240,
  impactScore: 87,
  visitedStates: ["Goa", "Kerala", "Karnataka", "Maharashtra"],
  preferences: {
    budgetTier: "Moderate",
    travelerType: "Couple",
    safetyPreference: "Strict",
    sustainabilityPreference: "High",
    crowdPreference: "Quiet Only",
    interests: ["Beach", "Food", "Scuba", "Nature"],
  },
};

const DEFAULT_BOOKINGS: Booking[] = [
  {
    id: "BK-109283",
    packageId: "pkg-goa-escape",
    packageTitle: "GOA ESCAPE — South & Hidden Coves",
    destinationId: "agonda",
    destinationName: "Agonda & Palolem",
    state: "Goa",
    date: "2026-09-15",
    travelers: 2,
    amount: 25998,
    hotelTier: "4-star",
    transport: "Shared",
    customActivities: ["Dolphin Cruise", "Butterfly Beach Trek"],
    paymentMethod: "UPI",
    paymentRef: "RR-PAY-827391",
    status: "Confirmed",
    timestamp: "24 Aug 2026",
  },
];

const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n-1",
    title: "Crowd Redistribution Bonus 🎉",
    message: "You selected Morjim Beach over crowded Baga Beach (+350 XP & +200 💎 earned!).",
    type: "reward",
    timestamp: "10 mins ago",
    read: false,
  },
  {
    id: "n-2",
    title: "Marine Safety Advisory 🌊",
    message: "High wave activity reported near Puri Beach, Odisha. Swimming restricted.",
    type: "safety",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: "n-3",
    title: "Hidden Gem Verified 💎",
    message: "Your submission 'Secret Butterfly Cove' has been verified by the community!",
    type: "gem",
    timestamp: "Yesterday",
    read: true,
  },
];

interface RoamState {
  user: UserProfile | null;
  favorites: string[];
  trip: string[];
  preferences: PreferenceKey[];
  itinerary: Itinerary | null;
  visitedStates: string[];
  ecoPoints: number;
  bookings: Booking[];
  hiddenGems: HiddenGem[];
  quests: Quest[];
  deals: Deal[];
  redeemedDeals: string[]; // deal IDs
  reviews: Review[];
  notifications: AppNotification[];
  celebrationModal: {
    isOpen: boolean;
    title: string;
    xp: number;
    points: number;
    badgeName?: string;
    description?: string;
  } | null;
}

const EMPTY: RoamState = {
  user: DEFAULT_PROFILE,
  favorites: ["agonda", "varkala", "marari"],
  trip: ["agonda"],
  preferences: ["Safety", "Low Crowd", "Eco-Friendly"],
  itinerary: null,
  visitedStates: ["Goa", "Kerala", "Karnataka", "Maharashtra"],
  ecoPoints: 1240,
  bookings: DEFAULT_BOOKINGS,
  hiddenGems: HIDDEN_GEMS,
  quests: INITIAL_QUESTS,
  deals: INITIAL_DEALS,
  redeemedDeals: [],
  reviews: [],
  notifications: DEFAULT_NOTIFICATIONS,
  celebrationModal: null,
};

const KEY = "roamradar.state.v2";

interface Ctx extends RoamState {
  hydrated: boolean;
  login: (email: string, name?: string) => void;
  logout: () => void;
  toggleFavorite: (id: string) => boolean;
  toggleTrip: (id: string) => boolean;
  setPreferences: (p: PreferenceKey[]) => void;
  updateUserPreferences: (prefs: Partial<UserPreferences>) => void;
  setItinerary: (i: Itinerary | null) => void;
  addVisitedState: (s: string) => void;
  addXpAndPoints: (xp: number, points: number, title?: string, reason?: string) => void;
  addBooking: (b: Booking) => void;
  submitHiddenGem: (gem: HiddenGem) => void;
  verifyHiddenGem: (gemId: string) => void;
  completeQuest: (questId: string) => void;
  redeemDeal: (deal: Deal) => boolean;
  addReview: (r: Review) => void;
  addNotification: (n: Omit<AppNotification, "id" | "timestamp" | "read">) => void;
  markNotificationsRead: () => void;
  closeCelebrationModal: () => void;
}

const RoamContext = createContext<Ctx | null>(null);

export function RoamProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RoamState>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({ ...EMPTY, ...parsed });
      }
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable */
    }
  }, [state, hydrated]);

  const toggleIn = useCallback((key: "favorites" | "trip", id: string) => {
    let added = false;
    setState((s) => {
      const has = s[key].includes(id);
      added = !has;
      return { ...s, [key]: has ? s[key].filter((x) => x !== id) : [...s[key], id] };
    });
    return !state[key].includes(id);
  }, [state]);

  const addXpAndPoints = useCallback(
    (xpBonus: number, pointsBonus: number, title = "REWARD UNLOCKED!", reason = "") => {
      setState((s) => {
        if (!s.user) return s;
        const newXp = s.user.xp + xpBonus;
        const newPoints = s.user.roamPoints + pointsBonus;

        let newLevel = s.user.level;
        let nextReq = s.user.nextLevelXp;
        let leveledUp = false;

        while (newXp >= nextReq) {
          newLevel += 1;
          nextReq = Math.round(xpForLevel(newLevel));
          leveledUp = true;
        }

        const newTitle = getLevelTitle(newLevel);

        if (leveledUp) {
          toast.success(`🎉 LEVEL UP! You reached Level ${newLevel} (${newTitle})!`);
        }

        return {
          ...s,
          ecoPoints: newPoints,
          user: {
            ...s.user,
            xp: newXp,
            level: newLevel,
            title: newTitle,
            nextLevelXp: nextReq,
            roamPoints: newPoints,
            impactScore: Math.min(100, s.user.impactScore + 2),
          },
          celebrationModal: {
            isOpen: true,
            title,
            xp: xpBonus,
            points: pointsBonus,
            description: reason || `You earned +${xpBonus} XP and +${pointsBonus} RoamPoints!`,
          },
        };
      });
    },
    []
  );

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      hydrated,
      login: (email, name = "Coastal Explorer") =>
        setState((s) => ({
          ...s,
          user: {
            ...(s.user ?? DEFAULT_PROFILE),
            email,
            name: name || s.user?.name || "Coastal Explorer",
          },
        })),
      logout: () => setState((s) => ({ ...s, user: null })),
      toggleFavorite: (id) => toggleIn("favorites", id),
      toggleTrip: (id) => toggleIn("trip", id),
      setPreferences: (preferences) => setState((s) => ({ ...s, preferences })),
      updateUserPreferences: (newPrefs) =>
        setState((s) =>
          s.user
            ? {
                ...s,
                user: {
                  ...s.user,
                  preferences: { ...s.user.preferences, ...newPrefs },
                },
              }
            : s
        ),
      setItinerary: (itinerary) => setState((s) => ({ ...s, itinerary })),
      addVisitedState: (st) => {
        setState((s) =>
          s.visitedStates.includes(st)
            ? s
            : {
                ...s,
                visitedStates: [...s.visitedStates, st],
                user: s.user
                  ? {
                      ...s.user,
                      visitedStates: [...s.user.visitedStates, st],
                    }
                  : null,
              }
        );
        addXpAndPoints(250, 120, "STATE PASSPORT STAMP!", `Stamped ${st} in your Coastal Passport!`);
      },
      addXpAndPoints,
      addBooking: (b) => {
        setState((s) => ({
          ...s,
          bookings: [b, ...s.bookings],
          trip: Array.from(new Set([...s.trip, b.destinationId])),
        }));
        addXpAndPoints(400, 250, "BOOKING CONFIRMED!", `Trip to ${b.destinationName} confirmed.`);
      },
      submitHiddenGem: (gem) => {
        setState((s) => ({
          ...s,
          hiddenGems: [gem, ...s.hiddenGems],
        }));
        addXpAndPoints(350, 250, "HIDDEN GEM SUBMITTED!", `Submitted '${gem.name}' for verification.`);
      },
      verifyHiddenGem: (gemId) => {
        setState((s) => ({
          ...s,
          hiddenGems: s.hiddenGems.map((g) =>
            g.id === gemId
              ? {
                  ...g,
                  verificationsCount: g.verificationsCount + 1,
                  verificationStatus:
                    g.verificationsCount + 1 >= 3 ? "Community Verified" : g.verificationStatus,
                }
              : g
          ),
        }));
        addXpAndPoints(75, 50, "VERIFICATION CONTRIBUTION!", "Helped verify a community discovery.");
      },
      completeQuest: (questId) => {
        const quest = state.quests.find((q) => q.id === questId);
        if (!quest || quest.isCompleted) return;

        setState((s) => ({
          ...s,
          quests: s.quests.map((q) =>
            q.id === questId ? { ...q, progress: q.total, isCompleted: true } : q
          ),
        }));
        addXpAndPoints(quest.rewardXp, quest.rewardPoints, "ROAM QUEST COMPLETED! 🎉", quest.title);
      },
      redeemDeal: (deal) => {
        if (!state.user || state.user.roamPoints < deal.pointsRequired) {
          toast.error(`Insufficient RoamPoints! You need ${deal.pointsRequired} 💎.`);
          return false;
        }

        setState((s) => ({
          ...s,
          user: s.user ? { ...s.user, roamPoints: s.user.roamPoints - deal.pointsRequired } : null,
          redeemedDeals: [...s.redeemedDeals, deal.id],
        }));
        toast.success(`Successfully redeemed ${deal.title}! Voucher Code: ${deal.code}`);
        return true;
      },
      addReview: (review) => {
        setState((s) => ({
          ...s,
          reviews: [review, ...s.reviews],
        }));
        addXpAndPoints(100, 50, "COMMUNITY REVIEW PUBLISHED!", "Thank you for contributing verified feedback.");
      },
      addNotification: (n) => {
        const notif: AppNotification = {
          ...n,
          id: `n-${Date.now()}`,
          timestamp: "Just now",
          read: false,
        };
        setState((s) => ({ ...s, notifications: [notif, ...s.notifications] }));
      },
      markNotificationsRead: () => {
        setState((s) => ({
          ...s,
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        }));
      },
      closeCelebrationModal: () => {
        setState((s) => ({ ...s, celebrationModal: null }));
      },
    }),
    [state, hydrated, toggleIn, addXpAndPoints]
  );

  return <RoamContext.Provider value={value}>{children}</RoamContext.Provider>;
}

export function useRoam() {
  const ctx = useContext(RoamContext);
  if (!ctx) throw new Error("useRoam must be used inside RoamProvider");
  return ctx;
}
