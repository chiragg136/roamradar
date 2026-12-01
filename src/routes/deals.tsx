import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Tag, Ticket, Trophy, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRoam } from "@/hooks/useRoam";
import { INITIAL_DEALS } from "@/data/questsData";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Exclusive Coastal Deals & Offers | RoamRadar" },
      { name: "description", content: "Redeem RoamPoints for discounts on local stays, seafood experiences, and adventure sports." },
    ],
  }),
  component: DealsPage,
});

function DealsPage() {
  const { user, redeemDeal, redeemedDeals } = useRoam();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-amber-300 border border-amber-500/20">
          <Sparkles className="size-3.5" /> RoamPoints Marketplace
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Exclusive Coastal Deals & Vouchers
        </h1>
        <p className="text-sm text-muted-foreground">
          Exchange your earned RoamPoints (💎) for discounts on verified local eco stays, seafood restaurants, and scuba diving.
        </p>
      </div>

      {/* User Balance Header */}
      <div className="glass-strong rounded-3xl border border-cyan-500/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40">
        <div>
          <span className="text-[10px] font-mono uppercase text-muted-foreground block">Available Balance</span>
          <h2 className="text-2xl font-extrabold text-cyan-300 flex items-center gap-2">
            <Sparkles className="size-6 text-cyan-400" /> {user?.roamPoints ?? 1240} RoamPoints (💎)
          </h2>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          Level {user?.level ?? 12} • {user?.title ?? "Explorer III"}
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {INITIAL_DEALS.map((deal) => {
          const isRedeemed = redeemedDeals.includes(deal.id);
          const canAfford = (user?.roamPoints ?? 0) >= deal.pointsRequired;

          return (
            <div
              key={deal.id}
              className={`glass-strong rounded-3xl border p-5 space-y-4 flex flex-col justify-between transition-all ${
                isRedeemed
                  ? "border-emerald-500/40 bg-emerald-950/10"
                  : "border-cyan-500/20 hover:border-cyan-500/40"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    {deal.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-cyan-300">
                    {deal.pointsRequired} 💎
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-foreground">{deal.title}</h3>
                  <span className="text-xs text-muted-foreground">{deal.businessName} • {deal.location}</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">{deal.description}</p>

                {isRedeemed && (
                  <div className="rounded-xl bg-emerald-950/40 p-2.5 border border-emerald-500/30 text-center font-mono text-xs text-emerald-300 font-bold">
                    VOUCHER CODE: {deal.code}
                  </div>
                )}
              </div>

              <Button
                variant={isRedeemed ? "outline" : "ocean"}
                size="sm"
                disabled={isRedeemed || !canAfford}
                onClick={() => redeemDeal(deal)}
                className={`w-full font-bold rounded-xl text-xs ${
                  isRedeemed ? "border-emerald-500/40 text-emerald-300" : ""
                }`}
              >
                {isRedeemed ? "✓ Voucher Unlocked" : canAfford ? `Redeem for ${deal.pointsRequired} 💎` : "Insufficient Points"}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
