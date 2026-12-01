import { Link, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  CheckCircle2,
  Compass,
  Crown,
  Heart,
  HelpCircle,
  Hotel,
  Layers,
  LogOut,
  Map,
  MapPin,
  Menu,
  Package as PkgIcon,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Star,
  Tag,
  Trophy,
  User,
  Users,
  Utensils,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { GlobalSearch } from "@/components/search/GlobalSearch";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useRoam } from "@/hooks/useRoam";
import { useSidebar } from "@/components/layout/SidebarContext";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/explore", label: "Explore" },
  { to: "/temples", label: "Temple Radar" },
  { to: "/planner", label: "AI Planner" },
  { to: "/multimodal", label: "Multimodal ₹" },
  { to: "/map", label: "Map" },
  { to: "/safety", label: "Safety Radar" },
  { to: "/hidden-gems", label: "Hidden Gems" },
  { to: "/gamification", label: "Gamification" },
  { to: "/businesses", label: "Businesses" },
  { to: "/packages", label: "Packages" },
  { to: "/trips", label: "My Trips" },
  { to: "/passport", label: "Passport" },
  { to: "/auth", label: "Login / Signup" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, logout, notifications, markNotificationsRead } = useRoam();
  const { collapsed, toggleCollapsed, toggleMobileOpen } = useSidebar();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-30 transition-all duration-300 ease-in-out",
          collapsed ? "lg:pl-20" : "lg:pl-64",
          scrolled ? "glass-strong border-b border-cyan-500/20" : "border-b border-transparent bg-slate-950/60 backdrop-blur-md"
        )}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center gap-3 px-4 py-3 sm:px-6" aria-label="Main">
          {/* Mobile Sidebar Hamburger Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden shrink-0 text-cyan-300 hover:bg-surface-2"
            aria-label="Toggle navigation drawer"
            onClick={toggleMobileOpen}
          >
            <Menu className="size-5" />
          </Button>

          {/* Desktop Sidebar Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex shrink-0 text-muted-foreground hover:text-cyan-300 hover:bg-surface-2"
            aria-label={collapsed ? "Expand sidebar navigation" : "Collapse sidebar navigation"}
            onClick={toggleCollapsed}
          >
            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
          </Button>

          <Link to="/" className="shrink-0 rounded-lg lg:hidden" aria-label="RoamRadar home">
            <Logo />
          </Link>

          {/* Primary Nav Quick Links */}
          <ul className="mx-auto hidden items-center gap-0.5 xl:flex">
            {NAV.slice(0, 7).map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-cyan-300"
                  activeProps={{ className: "bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>


          <div className="ml-auto flex items-center gap-2">
            {/* Global Search Button */}
            <Button
              variant="ghost"
              size="sm"
              aria-label="Search destinations"
              onClick={() => setSearchOpen(true)}
              className="text-xs text-muted-foreground hover:text-cyan-300 border border-white/5 rounded-full px-3"
            >
              <Search className="size-3.5 mr-1 text-cyan-400" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="ml-2 hidden rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground sm:inline-block">
                ⌘K
              </kbd>
            </Button>

            {/* Notifications Popover */}
            <Popover onOpenChange={(o) => o && markNotificationsRead()}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Notifications" className="relative rounded-full">
                  <Bell className="size-4 text-cyan-300" />
                  {unreadCount > 0 && (
                    <span className="absolute right-1 top-1 flex size-2.5 items-center justify-center rounded-full bg-rose-500 animate-pulse text-[8px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80 glass-strong border-cyan-500/30 p-0 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <Bell className="size-3.5 text-cyan-400" /> Notifications & Alerts
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">{notifications.length} Alerts</span>
                </div>
                <ul className="max-h-80 overflow-auto divide-y divide-border/40">
                  {notifications.map((n) => (
                    <li key={n.id} className={`p-3 text-xs transition-colors hover:bg-surface-2/60 ${!n.read ? "bg-cyan-950/20" : ""}`}>
                      <div className="flex items-center justify-between font-semibold text-foreground mb-1">
                        <span className="text-cyan-300">{n.title}</span>
                        <span className="text-[10px] text-muted-foreground">{n.timestamp}</span>
                      </div>
                      <p className="text-muted-foreground text-[11px] leading-relaxed">{n.message}</p>
                    </li>
                  ))}
                </ul>
              </PopoverContent>
            </Popover>

            {/* User Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" aria-label="Profile menu" className="rounded-full gap-2 p-1.5 border border-cyan-500/20 bg-surface-2/60">
                  <div className="flex size-7 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-extrabold text-xs">
                    {user?.name.charAt(0) ?? "E"}
                  </div>
                  <div className="hidden sm:block text-left text-xs">
                    <span className="font-bold text-foreground block leading-tight">{user?.title ?? "Explorer"}</span>
                    <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-0.5">
                      <Sparkles className="size-2.5" /> {user?.roamPoints ?? 1240} 💎
                    </span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-strong w-64 border-cyan-500/30 p-2 shadow-2xl">
                <DropdownMenuLabel className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-foreground">{user?.name ?? "Guest Voyager"}</span>
                    <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      Lvl {user?.level ?? 12}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{user?.email ?? "Sign in to earn RoamPoints"}</p>
                </DropdownMenuLabel>

                {/* Level Progress Mini Bar */}
                {user && (
                  <div className="my-2 rounded-xl bg-surface-2 p-2.5 border border-white/5 space-y-1.5 text-[10px]">
                    <div className="flex justify-between font-mono font-semibold">
                      <span className="text-muted-foreground">{user.title}</span>
                      <span className="text-cyan-400">{user.xp} / {user.nextLevelXp} XP</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400"
                        style={{ width: `${Math.min(100, (user.xp / user.nextLevelXp) * 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-muted-foreground">Impact Score:</span>
                      <strong className="text-teal-400 font-bold">{user.impactScore}/100 🌱</strong>
                    </div>
                  </div>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => navigate({ to: "/auth" })}>
                  <User className="mr-2 size-4 text-amber-400" /> Sign In / Create Account
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/dashboard" })}>
                  <Trophy className="mr-2 size-4 text-cyan-400" /> Explorer Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/profile" })}>
                  <User className="mr-2 size-4 text-teal-400" /> My Profile & Stats
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/trips" })}>
                  <PkgIcon className="mr-2 size-4 text-sky-400" /> My Trips & Bookings
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/payments" })}>
                  <Receipt className="mr-2 size-4 text-emerald-400" /> Payments & Tax Receipts
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/gamification" })}>
                  <Trophy className="mr-2 size-4 text-amber-400" /> Coastal Gamification Hub
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/quests" })}>
                  <Zap className="mr-2 size-4 text-amber-400" /> Daily Coastal Quests
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/rewards" })}>
                  <Sparkles className="mr-2 size-4 text-cyan-400" /> RoamPoints Bank ({user?.roamPoints ?? 1240} 💎)
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate({ to: "/passport" })}>
                  <MapPin className="mr-2 size-4 text-emerald-400" /> Coastal Passport & Badges
                </DropdownMenuItem>

                <DropdownMenuSeparator />
                {user ? (
                  <DropdownMenuItem onSelect={() => logout()} className="text-rose-400 focus:text-rose-300">
                    <LogOut className="mr-2 size-4" /> Sign out
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onSelect={() => navigate({ to: "/auth" })}>
                    <User className="mr-2 size-4" /> Sign in / Register
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Direct Login Button */}
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex text-xs border-cyan-500/30 text-cyan-300 font-bold rounded-full">
              <Link to="/auth">Sign In</Link>
            </Button>

            {/* CTA Button */}
            <Button asChild variant="ocean" size="sm" className="hidden sm:inline-flex font-bold rounded-full text-xs">
              <Link to="/planner">Plan My Trip →</Link>
            </Button>

            {/* Mobile Hamburger Drawer Trigger */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-muted-foreground hover:text-cyan-400"
              aria-label="Open navigation drawer"
              onClick={toggleMobileOpen}
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </nav>
      </header>

      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

