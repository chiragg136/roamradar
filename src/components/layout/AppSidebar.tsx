import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  Award,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Gem,
  Heart,
  Landmark,
  LayoutDashboard,
  Leaf,
  LogOut,
  Map,
  MapPin,
  MessageSquare,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  PhoneCall,
  Receipt,
  Route,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Target,
  Trophy,
  User,
  Utensils,
  Waves,
  X,
} from "lucide-react";
import { useSidebar } from "@/components/layout/SidebarContext";
import { useRoam } from "@/hooks/useRoam";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeColor?: string;
}

interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
}

export const NAVIGATION_GROUPS: NavGroup[] = [
  {
    id: "main",
    title: "Main Radar",
    items: [
      { to: "/", label: "Home Dashboard", icon: LayoutDashboard },
      { to: "/explore", label: "Explore Destinations", icon: Compass, badge: "35+" },
      { to: "/map", label: "Interactive GIS Map", icon: Map },
      { to: "/discover", label: "Discover Coasts", icon: Waves },
    ],
  },
  {
    id: "discover",
    title: "Sacred & Coastal Discover",
    items: [
      {
        to: "/temples",
        label: "Temple Radar",
        icon: Landmark,
        badge: "191",
        badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      },
      {
        to: "/hidden-gems",
        label: "Hidden Gems",
        icon: Gem,
        badge: "💎",
        badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
      },
      { to: "/businesses", label: "Local Experiences & Food", icon: Utensils },
      { to: "/packages", label: "Tour Packages", icon: Package },
    ],
  },
  {
    id: "planning",
    title: "Travel Planning",
    items: [
      {
        to: "/planner",
        label: "AI Trip Planner",
        icon: Route,
        badge: "AI",
        badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
      },
      {
        to: "/multimodal",
        label: "Multimodal Cost Optimizer",
        icon: ArrowLeftRight,
        badge: "₹ SAVE",
        badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      },
      { to: "/trips", label: "My Itineraries", icon: Calendar },
      {
        to: "/eco",
        label: "EcoRoute & Carbon",
        icon: Leaf,
        badge: "Eco",
        badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      },
      { to: "/saved", label: "Saved Places", icon: Heart },
      { to: "/deals", label: "Deals & RoamRewards", icon: Tag },
    ],
  },
  {
    id: "intelligence",
    title: "Intelligence & Safety",
    items: [
      {
        to: "/safety",
        label: "Ocean Safety Radar",
        icon: ShieldAlert,
        badge: "Live",
        badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
      },
      { to: "/whatif", label: "What-If Simulator", icon: SlidersHorizontal },
      { to: "/emergency", label: "Emergency SOS", icon: PhoneCall },
      { to: "/reviews", label: "Reviews & Feedback", icon: MessageSquare },
    ],
  },
  {
    id: "account",
    title: "Account & Gamification",
    items: [
      { to: "/dashboard", label: "Explorer Dashboard", icon: Trophy },
      { to: "/gamification", label: "Gamification Hub", icon: Award },
      {
        to: "/quests",
        label: "Coastal Quests",
        icon: Target,
        badge: "7",
        badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
      },
      { to: "/passport", label: "Coastal Passport", icon: MapPin },
      { to: "/rewards", label: "RoamPoints Bank", icon: Sparkles },
      { to: "/profile", label: "Profile & Stats", icon: User },
      { to: "/payments", label: "Payments & Tax", icon: Receipt },
    ],
  },
];

export function AppSidebar() {
  const { collapsed, toggleCollapsed, mobileOpen, setMobileOpen } = useSidebar();
  const { user, logout } = useRoam();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  // Track collapsed state of accordion groups in expanded mode
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    main: true,
    discover: true,
    planning: true,
    intelligence: true,
    account: true,
  });

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isCurrentActive = (to: string) => {
    if (to === "/") return currentPath === "/";
    return currentPath.startsWith(to);
  };

  const renderNavContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between overflow-hidden">
      {/* Top Header / Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-cyan-500/20 px-3 py-2">
        <Link
          to="/"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex items-center gap-2.5 overflow-hidden text-left"
          aria-label="RoamRadar home"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-emerald-400 shadow-md shadow-cyan-500/20 text-slate-950 font-black text-sm">
            RR
          </div>
          {(!collapsed || isMobile) && (
            <div className="flex flex-col overflow-hidden">
              <span className="font-extrabold tracking-tight text-foreground text-sm font-sans flex items-center gap-1 leading-tight">
                RoamRadar
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.2 rounded border border-cyan-500/20">
                  PRO
                </span>
              </span>
              <span className="text-[10px] text-muted-foreground font-mono truncate">
                Tourism & Temple Radar
              </span>
            </div>
          )}
        </Link>

        {/* Toggle Button */}
        {isMobile ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-5" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="size-8 rounded-lg text-muted-foreground hover:bg-surface-2 hover:text-cyan-400"
          >
            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
          </Button>
        )}
      </div>

      {/* Navigation Groups List */}
      <nav
        aria-label="Application navigation"
        className="flex-1 overflow-y-auto px-2 py-3 space-y-4 scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-transparent"
      >
        <TooltipProvider delayDuration={150}>
          {NAVIGATION_GROUPS.map((group) => {
            const isGroupOpen = openGroups[group.id] ?? true;

            return (
              <div key={group.id} className="space-y-1">
                {/* Group Heading */}
                {(!collapsed || isMobile) && (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="flex w-full items-center justify-between px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider uppercase text-muted-foreground/80 hover:text-cyan-400 transition-colors"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={cn(
                        "size-3 transition-transform duration-200",
                        !isGroupOpen && "-rotate-90"
                      )}
                    />
                  </button>
                )}

                {/* Items */}
                {(isGroupOpen || collapsed) && (
                  <ul className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isCurrentActive(item.to);

                      if (collapsed && !isMobile) {
                        return (
                          <li key={item.to}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Link
                                  to={item.to}
                                  className={cn(
                                    "flex size-10 items-center justify-center rounded-xl mx-auto transition-all",
                                    active
                                      ? "bg-cyan-500/15 text-cyan-400 shadow-sm shadow-cyan-500/20 border border-cyan-500/30"
                                      : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                                  )}
                                  aria-label={item.label}
                                >
                                  <Icon className="size-4 shrink-0" />
                                </Link>
                              </TooltipTrigger>
                              <TooltipContent side="right" className="flex items-center gap-2 bg-slate-900 border border-cyan-500/30 text-xs">
                                <span>{item.label}</span>
                                {item.badge && (
                                  <span
                                    className={cn(
                                      "text-[10px] font-mono px-1.5 py-0.2 rounded border",
                                      item.badgeColor || "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                                    )}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </TooltipContent>
                            </Tooltip>
                          </li>
                        );
                      }

                      return (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onClick={() => isMobile && setMobileOpen(false)}
                            className={cn(
                              "group flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-all",
                              active
                                ? "bg-cyan-500/15 text-cyan-300 font-bold border-l-2 border-cyan-400 shadow-sm shadow-cyan-500/10"
                                : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                            )}
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <Icon
                                className={cn(
                                  "size-4 shrink-0 transition-colors",
                                  active
                                    ? "text-cyan-400"
                                    : "text-muted-foreground group-hover:text-cyan-300"
                                )}
                              />
                              <span className="truncate">{item.label}</span>
                            </div>
                            {item.badge && (
                              <span
                                className={cn(
                                  "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full border shrink-0",
                                  item.badgeColor || "bg-cyan-500/15 text-cyan-300 border-cyan-500/20"
                                )}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </TooltipProvider>
      </nav>

      {/* Bottom Profile / Quick Info Area */}
      <div className="shrink-0 border-t border-cyan-500/20 p-2.5 bg-slate-950/40">
        {(!collapsed || isMobile) ? (
          <div className="space-y-2">
            <Link
              to="/profile"
              onClick={() => isMobile && setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-surface-2"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-black text-xs">
                {user?.name.charAt(0) ?? "A"}
              </div>
              <div className="flex-1 overflow-hidden text-left">
                <span className="font-bold text-xs text-foreground block truncate">
                  {user?.name ?? "Explorer Aarav"}
                </span>
                <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                  <Sparkles className="size-2.5 text-amber-400" /> Lvl {user?.level ?? 12} · {user?.roamPoints ?? 1240} 💎
                </span>
              </div>
            </Link>

            <div className="flex items-center justify-between text-[11px] text-muted-foreground px-1 pt-1 border-t border-white/5">
              <Link
                to="/planner"
                onClick={() => isMobile && setMobileOpen(false)}
                className="hover:text-cyan-400 transition-colors"
              >
                Plan Trip →
              </Link>
              <Link
                to="/auth"
                onClick={() => isMobile && setMobileOpen(false)}
                className="hover:text-cyan-400 transition-colors"
              >
                {user ? "Sign In" : "Register"}
              </Link>
            </div>
          </div>
        ) : (
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/profile"
                  className="flex size-9 items-center justify-center rounded-xl mx-auto bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-black text-xs hover:scale-105 transition-transform"
                  aria-label="Profile"
                >
                  {user?.name.charAt(0) ?? "A"}
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-slate-900 border border-cyan-500/30 text-xs">
                {user?.name ?? "Explorer Aarav"} (Lvl {user?.level ?? 12})
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        aria-label="Main sliding navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden lg:flex flex-col bg-slate-950/95 backdrop-blur-xl border-r border-cyan-500/20 transition-all duration-300 ease-in-out shadow-2xl",
          collapsed ? "w-20" : "w-64"
        )}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className="fixed inset-0 z-50 lg:hidden"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-slate-950 border-r border-cyan-500/30 shadow-2xl animate-in slide-in-from-left duration-250">
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
