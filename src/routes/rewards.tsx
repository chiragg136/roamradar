import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Trophy, Zap, ShieldCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRoam } from "@/hooks/useRoam";
import { INITIAL_DEALS } from "@/data/questsData";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "RoamPoints Rewards Bank & Store | RoamRadar" },
      { name: "description", content: "View your RoamPoints balance, transaction history, and unlocked discount vouchers." },
    ],
  }),
  component: RewardsPage,
});

function RewardsPage() {
  const { user, redeemDeal, redeemedDeals } = useRoam();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <Sparkles className="size-3.5" /> Official RoamPoints Bank (💎)
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          RoamPoints & Travel Rewards
        </h1>
        <p className="text-sm text-muted-foreground">
          Earn points for choosing low-crowd destinations, discovering hidden gems, and supporting local coastal businesses.
        </p>
      </div>

      {/* Points Ledger Banner */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/50 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase text-muted-foreground block">Current Balance</span>
            <strong className="text-4xl font-extrabold text-cyan-300 flex items-center gap-2">
              <Sparkles className="size-8 text-cyan-400 animate-pulse" /> {user?.roamPoints ?? 1240} 💎 RoamPoints
            </strong>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild variant="ocean" size="sm" className="font-bold rounded-xl text-xs">
              <Link to="/quests">Complete Quests for Points →</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
            <span className="text-muted-foreground text-[10px] block uppercase">Hidden Gem Discovery</span>
            <strong className="text-emerald-400 text-sm font-bold">+250 💎 / Gem</strong>
          </div>
          <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
            <span className="text-muted-foreground text-[10px] block uppercase">Crowd Balance Bonus</span>
            <strong className="text-cyan-300 text-sm font-bold">+200 💎 / Trip</strong>
          </div>
          <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
            <span className="text-muted-foreground text-[10px] block uppercase">Local Support</span>
            <strong className="text-amber-400 text-sm font-bold">+100 💎 / Visit</strong>
          </div>
          <div className="rounded-2xl bg-surface-2 p-3 border border-white/5 space-y-1">
            <span className="text-muted-foreground text-[10px] block uppercase">Verified Review</span>
            <strong className="text-teal-400 text-sm font-bold">+50 💎 / Review</strong>
          </div>
        </div>
      </div>

      {/* Available Vouchers */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Tag className="size-5 text-amber-400" /> Available Discount Vouchers & Offers
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INITIAL_DEALS.map((d) => {
            const isRedeemed = redeemedDeals.includes(d.id);
            return (
              <div key={d.id} className="glass-strong rounded-2xl border border-cyan-500/20 p-4 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-cyan-400 font-bold">{d.discountText}</span>
                  <span className="font-mono text-amber-400">{d.pointsRequired} 💎</span>
                </div>
                <h4 className="text-sm font-bold text-foreground">{d.title}</h4>
                <p className="text-xs text-muted-foreground">{d.businessName}</p>
                <Button
                  variant={isRedeemed ? "outline" : "ocean"}
                  size="sm"
                  disabled={isRedeemed}
                  onClick={() => redeemDeal(d)}
                  className="w-full text-xs font-bold rounded-xl"
                >
                  {isRedeemed ? `UNLOCKED (${d.code})` : "Redeem Now"}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
