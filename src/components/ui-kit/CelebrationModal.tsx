import { Sparkles, Trophy, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRoam } from "@/hooks/useRoam";

export function CelebrationModal() {
  const { celebrationModal, closeCelebrationModal } = useRoam();

  if (!celebrationModal?.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl border border-cyan-500/40 glass-strong bg-gradient-to-b from-slate-900 via-slate-950 to-cyan-950/80 p-6 text-center shadow-2xl space-y-6">
        <button
          onClick={closeCelebrationModal}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1 rounded-full bg-surface-2"
        >
          <X className="size-4" />
        </button>

        <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-amber-400 via-cyan-400 to-teal-300 text-slate-950 shadow-xl shadow-cyan-500/20">
          <Trophy className="size-10 animate-bounce" />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            {celebrationModal.title}
          </span>
          <h3 className="text-2xl font-extrabold text-white">
            Congratulations Explorer! 🎉
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {celebrationModal.description}
          </p>
        </div>

        {/* Rewards Earned Pills */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-2xl bg-surface-2 p-3 border border-amber-500/30 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase text-muted-foreground block">Experience Gained</span>
            <strong className="text-xl font-bold text-amber-400 flex items-center justify-center gap-1">
              <Zap className="size-4 text-amber-400" /> +{celebrationModal.xp} XP
            </strong>
          </div>

          <div className="rounded-2xl bg-surface-2 p-3 border border-cyan-500/30 text-center space-y-1">
            <span className="text-[10px] font-mono uppercase text-muted-foreground block">RoamPoints Earned</span>
            <strong className="text-xl font-bold text-cyan-300 flex items-center justify-center gap-1">
              <Sparkles className="size-4 text-cyan-400" /> +{celebrationModal.points} 💎
            </strong>
          </div>
        </div>

        <Button
          onClick={closeCelebrationModal}
          variant="ocean"
          size="lg"
          className="w-full font-bold rounded-2xl shadow-lg"
        >
          Continue Exploring →
        </Button>
      </div>
    </div>
  );
}
