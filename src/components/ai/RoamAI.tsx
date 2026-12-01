import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, ChevronRight, MessageSquare, Sparkles, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { aiService, type Alternative } from "@/services/aiService";
import type { Destination } from "@/types";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  destination?: Destination;
  alternatives?: Alternative[];
  action?: { label: string; to: string };
  time: string;
}

const PRESETS = [
  "Safest beach right now?",
  "Quiet spot under ₹15,000?",
  "Best eco-certified coast?",
  "Why is Goa crowded today?",
];

export function RoamAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "ai",
      text: "Hello! I am RoamAI — your coastal suitability radar intelligence. Ask me about beach safety, crowd peaks, budgets, eco-ratings or trip plans!",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const q = (textToSend || input).trim();
    if (!q) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: q,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const res = aiService.answer(q);
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: "ai",
      text: res.text,
      destination: res.destination,
      alternatives: res.alternatives,
      action: res.action,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    if (!textToSend) setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600 p-3.5 text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/25"
          aria-label="Open RoamAI Assistant"
        >
          <div className="relative flex size-6 items-center justify-center">
            <Sparkles className="size-5 animate-pulse text-white" />
          </div>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-wide transition-all duration-300 group-hover:max-w-xs pr-1">
            Ask RoamAI
          </span>
          <span className="absolute -top-1 -right-1 flex size-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex size-3 rounded-full bg-cyan-300"></span>
          </span>
        </button>
      )}

      {open && (
        <div className="glass-strong flex h-[520px] w-[360px] sm:w-[400px] flex-col overflow-hidden rounded-2xl border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/60 bg-surface-2/80 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-bold shadow-inner">
                <Bot className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  RoamAI Radar <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] text-cyan-300 font-mono">LIVE</span>
                </h3>
                <p className="text-[11px] text-muted-foreground">Coastal Intelligence Engine</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-full hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Preset chips */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-border/40 bg-surface-1/40 px-3 py-2 text-xs scrollbar-none">
            {PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="shrink-0 rounded-full border border-cyan-500/20 bg-cyan-950/30 px-2.5 py-1 text-[11px] text-cyan-200 hover:bg-cyan-500/20 hover:text-white transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Messages body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs scrollbar-thin">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.sender === "user"
                      ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none shadow-md"
                      : "bg-surface-2/90 border border-border text-foreground rounded-bl-none"
                  }`}
                >
                  {m.text}

                  {m.destination && (
                    <div className="mt-2.5 rounded-xl border border-cyan-500/30 bg-black/40 p-2.5">
                      <div className="flex items-center justify-between font-medium text-cyan-300">
                        <span>{m.destination.name}, {m.destination.state}</span>
                        <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px]">
                          {m.destination.overallScore}/100
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">
                        {m.destination.description}
                      </p>
                      <Link
                        to="/destinations/$id"
                        params={{ id: m.destination.id }}
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-cyan-400 hover:underline font-semibold"
                      >
                        View Full Radar <ArrowUpRight className="size-3" />
                      </Link>
                    </div>
                  )}

                  {m.alternatives && m.alternatives.length > 0 && (
                    <div className="mt-2 space-y-1.5">
                      <p className="text-[10px] uppercase font-bold text-cyan-400">Quieter Alternatives:</p>
                      {m.alternatives.map((alt) => (
                        <Link
                          key={alt.destination.id}
                          to="/destinations/$id"
                          params={{ id: alt.destination.id }}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 p-1.5 text-[11px] hover:bg-cyan-500/10"
                        >
                          <span className="font-medium text-foreground">{alt.destination.name}</span>
                          <span className="text-[10px] text-teal-400">{alt.reason}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {m.action && (
                    <div className="mt-2">
                      <Button
                        asChild
                        variant="ocean"
                        size="sm"
                        className="h-7 text-[11px] px-3 w-full"
                      >
                        <Link to={m.action.to} onClick={() => setOpen(false)}>
                          {m.action.label} <ChevronRight className="size-3 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
                <span className="mt-1 text-[9px] text-muted-foreground px-1">{m.time}</span>
              </div>
            ))}
          </div>

          {/* Footer Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t border-border bg-surface-2/80 p-3"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about safety, crowds, budget..."
              className="h-9 text-xs glass bg-surface-1/60 border-cyan-500/30 focus-visible:ring-cyan-500"
            />
            <Button
              type="submit"
              size="icon"
              className="h-9 w-9 shrink-0 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:from-teal-400 hover:to-cyan-400"
            >
              <MessageSquare className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
