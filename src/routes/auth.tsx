import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  Shield,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRoam } from "@/hooks/useRoam";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In / Join RoamRadar Ecosystem | RoamRadar" },
      { name: "description", content: "Create an account or sign in to track coastal safety, earn RoamPoints, and discover hidden beaches." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { login, updateUserPreferences, addXpAndPoints } = useRoam();
  const [tab, setTab] = useState<"login" | "signup">("signup");
  const [showSetupModal, setShowSetupModal] = useState(false);

  // Form states
  const [email, setEmail] = useState("aarav.explorer@roamradar.io");
  const [password, setPassword] = useState("••••••••");
  const [name, setName] = useState("Aarav Sharma");

  // Setup preferences
  const [budgetTier, setBudgetTier] = useState<"Budget" | "Moderate" | "Luxury">("Moderate");
  const [travelerType, setTravelerType] = useState<"Solo" | "Couple" | "Family" | "Friends">("Couple");
  const [safetyPref, setSafetyPref] = useState<"Strict" | "Balanced" | "Adventurous">("Strict");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, "Aarav Sharma");
    toast.success("Welcome back to RoamRadar! 👋");
    navigate({ to: "/dashboard" });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, name);
    setShowSetupModal(true);
  };

  const handleCompleteSetup = () => {
    updateUserPreferences({
      budgetTier,
      travelerType,
      safetyPreference: safetyPref,
    });
    addXpAndPoints(150, 100, "ACCOUNT CREATED & PERSONALIZED!", "Welcome bonus unlocked.");
    setShowSetupModal(false);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
            <Sparkles className="size-3.5" /> India's AI Coastal Tourism Platform
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">
            {tab === "signup" ? "Join RoamRadar" : "Welcome Back"}
          </h1>
          <p className="text-xs text-muted-foreground">
            {tab === "signup"
              ? "Discover hidden beaches, track real-time ocean safety & earn RoamPoints."
              : "Sign in to access your Coastal Passport, bookings, and XP rank."}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-2xl bg-surface-2 p-1 border border-cyan-500/20 text-xs">
          <button
            onClick={() => setTab("signup")}
            className={`flex-1 rounded-xl py-2.5 font-bold transition-all ${
              tab === "signup" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Create Account
          </button>
          <button
            onClick={() => setTab("login")}
            className={`flex-1 rounded-xl py-2.5 font-bold transition-all ${
              tab === "login" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Auth Card */}
        <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 sm:p-8 space-y-6">
          {tab === "signup" ? (
            <form onSubmit={handleSignup} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your name"
                    className="pl-10 rounded-xl bg-surface-2 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your@email.com"
                    className="pl-10 rounded-xl bg-surface-2 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="At least 8 characters"
                    className="pl-10 rounded-xl bg-surface-2 text-xs"
                  />
                </div>
              </div>

              <Button type="submit" variant="ocean" size="lg" className="w-full font-bold rounded-xl text-xs">
                Create Account & Personalize →
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 rounded-xl bg-surface-2 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="font-semibold text-foreground">Password</label>
                  <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Password reset link sent to email."); }} className="text-[11px] text-cyan-400 hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 rounded-xl bg-surface-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground text-[11px]">
                <input type="checkbox" defaultChecked id="remember" className="rounded" />
                <label htmlFor="remember">Remember me on this device</label>
              </div>

              <Button type="submit" variant="ocean" size="lg" className="w-full font-bold rounded-xl text-xs">
                Sign In to Dashboard →
              </Button>
            </form>
          )}

          {/* Google Login Placeholder */}
          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/60" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-surface-1 px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              login("explorer@google.com", "Google Explorer");
              toast.success("Signed in with Google!");
              navigate({ to: "/dashboard" });
            }}
            className="w-full text-xs border-cyan-500/20 hover:bg-cyan-500/10 text-cyan-300 font-semibold rounded-xl"
          >
            Google OAuth Login
          </Button>
        </div>
      </div>

      {/* POST-SIGNUP PERSONALIZATION MODAL */}
      {showSetupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-lg rounded-3xl border border-cyan-500/30 glass-strong bg-slate-950 p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-mono font-bold uppercase text-cyan-300 border border-cyan-500/20">
                Setup Step 1 of 1
              </span>
              <h2 className="text-2xl font-extrabold text-foreground">
                Personalize Your RoamRadar 👋
              </h2>
              <p className="text-xs text-muted-foreground">
                Help our AI recommend the best coastal beaches, deals, and safety warnings for you.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              {/* Preferred Budget */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Preferred Trip Budget</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Budget", "Moderate", "Luxury"] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudgetTier(b)}
                      className={`rounded-xl p-2.5 font-semibold text-xs border transition-all ${
                        budgetTier === b ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold" : "bg-surface-2 border-white/5 text-muted-foreground"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Traveler Type */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Traveler Type</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["Solo", "Couple", "Family", "Friends"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTravelerType(t)}
                      className={`rounded-xl p-2.5 font-semibold text-xs border transition-all ${
                        travelerType === t ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold" : "bg-surface-2 border-white/5 text-muted-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Safety Preference */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground">Ocean Safety Preference</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Strict", "Balanced", "Adventurous"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSafetyPref(s)}
                      className={`rounded-xl p-2.5 font-semibold text-xs border transition-all ${
                        safetyPref === s ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold" : "bg-surface-2 border-white/5 text-muted-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              onClick={handleCompleteSetup}
              variant="ocean"
              size="lg"
              className="w-full font-bold rounded-2xl"
            >
              Complete Setup & Open Dashboard →
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
