import { useState, useMemo } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Compass,
  Gem,
  Landmark,
  Layers,
  MapPin,
  Route,
  Search,
  Sparkles,
  Waves,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { destinationService } from "@/services/destinationService";
import { templeService } from "@/services/templeService";
import { HIDDEN_GEMS } from "@/data/hiddenGemsData";
import { NAVIGATION_GROUPS } from "@/components/layout/AppSidebar";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const QUICK_SEARCH_EXAMPLES = [
  "Somnath",
  "Puri Jagannath",
  "Dwarka",
  "Murudeshwar",
  "Shore Temple",
  "Varkala",
  "Goa",
  "Safety Radar",
  "EcoRoute",
];

export function GlobalSearch({ open, onOpenChange }: Props) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // 1. Matched Destinations
  const matchedDestinations = useMemo(() => {
    if (!query.trim()) return [];
    return destinationService.search(query).slice(0, 5);
  }, [query]);

  // 2. Matched Temples
  const matchedTemples = useMemo(() => {
    if (!query.trim()) return [];
    return templeService.search(query).slice(0, 5);
  }, [query]);

  // 3. Matched Hidden Gems
  const matchedGems = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return HIDDEN_GEMS.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.location.toLowerCase().includes(q) ||
        g.state.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [query]);

  // 4. Matched Navigation Pages
  const matchedPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allItems = NAVIGATION_GROUPS.flatMap((g) => g.items);
    if (!q) return allItems.slice(0, 8);
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.to.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelectPage = (to: string) => {
    onOpenChange(false);
    setQuery("");
    navigate({ to });
  };

  const handleSelectTemple = (templeId: string) => {
    onOpenChange(false);
    setQuery("");
    navigate({ to: "/temples/$templeId", params: { templeId } });
  };

  const handleSelectDestination = (id: string) => {
    onOpenChange(false);
    setQuery("");
    navigate({ to: "/destinations/$id", params: { id } });
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="Search temples, beaches, pages, or travel intelligence (Ctrl+K)..."
      />
      <CommandList className="max-h-[70vh] overflow-y-auto">
        {query &&
          !matchedTemples.length &&
          !matchedDestinations.length &&
          !matchedGems.length &&
          !matchedPages.length && (
            <CommandEmpty>
              No coastal radar matches found for “{query}”. Try “Somnath”, “Puri”, or “Safety”.
            </CommandEmpty>
          )}

        {!query && (
          <CommandGroup heading="Popular Quick Searches">
            <div className="flex flex-wrap gap-1.5 p-2">
              {QUICK_SEARCH_EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setQuery(example)}
                  className="rounded-lg bg-surface-2 px-2.5 py-1 text-xs text-muted-foreground hover:bg-cyan-500/10 hover:text-cyan-300 transition-colors border border-white/5 font-mono"
                >
                  {example}
                </button>
              ))}
            </div>
          </CommandGroup>
        )}

        {/* Temples Category */}
        {matchedTemples.length > 0 && (
          <CommandGroup heading="🛕 Temple Radar Records">
            {matchedTemples.map((temple) => (
              <CommandItem
                key={temple.templeId}
                value={`${temple.templeName} ${temple.primaryDeity} ${temple.cityOrArea} ${temple.stateUt}`}
                onSelect={() => handleSelectTemple(temple.templeId)}
                className="flex items-center justify-between gap-2 py-2"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Landmark className="size-4 shrink-0 text-amber-400" />
                  <div className="truncate">
                    <span className="font-semibold text-foreground text-sm block">
                      {temple.templeName}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Lord {temple.primaryDeity} · {temple.cityOrArea}, {temple.stateUt}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 shrink-0">
                  {temple.coastalCategory.replace("_", " ")}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {/* Coastal Destinations */}
        {matchedDestinations.length > 0 && (
          <CommandGroup heading="🌊 Coastal Destinations & Beaches">
            {matchedDestinations.map((d) => (
              <CommandItem
                key={d.id}
                value={`${d.name} ${d.state} beach`}
                onSelect={() => handleSelectDestination(d.id)}
                className="flex items-center justify-between gap-2 py-2"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Waves className="size-4 shrink-0 text-cyan-400" />
                  <div className="truncate">
                    <span className="font-semibold text-foreground text-sm block">
                      {d.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {d.state} · Safe Score: {d.safetyScore}/100
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shrink-0">
                  {d.overallScore}/100 Overall
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {/* Hidden Gems */}
        {matchedGems.length > 0 && (
          <CommandGroup heading="💎 Hidden Coastal Gems">
            {matchedGems.map((gem) => (
              <CommandItem
                key={gem.id}
                value={`${gem.name} ${gem.state} ${gem.location}`}
                onSelect={() => handleSelectPage("/hidden-gems")}
                className="flex items-center justify-between gap-2 py-2"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Gem className="size-4 shrink-0 text-purple-400" />
                  <div className="truncate">
                    <span className="font-semibold text-foreground text-sm block">
                      {gem.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {gem.location}, {gem.state}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 shrink-0">
                  {gem.gemScore} Gem Score
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {/* Navigation Pages */}
        {matchedPages.length > 0 && (
          <CommandGroup heading={query ? "Navigation Pages" : "Quick Navigate to Pages"}>
            {matchedPages.map((item) => {
              const Icon = item.icon;
              return (
                <CommandItem
                  key={item.to}
                  value={`${item.label} page ${item.to}`}
                  onSelect={() => handleSelectPage(item.to)}
                  className="flex items-center justify-between gap-2 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4 shrink-0 text-cyan-400" />
                    <span className="text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {item.to}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
