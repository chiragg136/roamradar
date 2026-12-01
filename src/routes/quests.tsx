import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Compass, Sparkles, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRoam } from "@/hooks/useRoam";

export const Route = createFileRoute("/quests")({
  head: () => ({
    meta: [
      { title: "🌊 AI-Generated Roam Quests | RoamRadar" },
      { name: "description", content: "Complete dynamic coastal quests based on live conditions to earn XP, RoamPoints, and explorer badges." },
    ],
  }),
  component: QuestsPage,
});

function QuestsPage() {
  const { quests, completeQuest } = useRoam();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
          <Trophy className="size-3.5 text-amber-400" /> AI Dynamic Quests Engine
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          🌊 Daily Coastal Quests
        </h1>
        <p className="text-sm text-muted-foreground">
          Quests dynamically shift based on real-time beach crowd levels, ocean wave alerts, and local economic needs.
        </p>
      </div>

      {/* Quests Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {quests.map((q) => {
          const isDone = q.isCompleted;
          const pct = Math.round((q.progress / q.total) * 100);

          return (
            <div
              key={q.id}
              className={`glass-strong rounded-3xl border p-6 space-y-5 transition-all shadow-xl ${
                isDone ? "border-emerald-500/40 bg-emerald-950/10" : "border-cyan-500/20"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-surface-2 text-3xl border border-white/10 shrink-0">
                    {q.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                      {q.category} Quest
                    </span>
                    <h3 className="text-lg font-bold text-foreground">{q.title}</h3>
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
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-mono text-cyan-400">{q.progress} / {q.total}</span>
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
                className={`w-full font-bold rounded-xl text-xs ${
                  isDone ? "border-emerald-500/40 text-emerald-300" : ""
                }`}
              >
                {isDone ? "✓ QUEST COMPLETED" : "Claim Quest Progress →"}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
