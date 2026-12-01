import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Heart, MapPin, Trash2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";
import { EmptyState } from "@/components/ui-kit/states";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [
      { title: "Saved Coastal Destinations | RoamRadar" },
      { name: "description", content: "Manage your bookmarked coastal beaches and planned trips." },
    ],
  }),
  component: SavedPage,
});

function SavedPage() {
  const { favorites, toggleFavorite } = useRoam();
  const savedDestinations = DESTINATIONS.filter((d) => favorites.includes(d.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-foreground flex items-center gap-2">
            <Bookmark className="size-6 text-cyan-400" /> Saved Destinations & Trips
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {savedDestinations.length} coastal destinations saved to your account.
          </p>
        </div>
      </div>

      {savedDestinations.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedDestinations.map((d) => (
            <div
              key={d.id}
              className="glass-strong relative overflow-hidden rounded-2xl border border-white/10 p-4 space-y-3"
            >
              <div className="relative h-44 w-full rounded-xl overflow-hidden">
                <img src={d.image} alt={d.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <button
                  onClick={() => toggleFavorite(d.id)}
                  className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg"
                  aria-label="Remove favorite"
                >
                  <Trash2 className="size-4" />
                </button>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <h3 className="text-base font-bold text-white">{d.name}</h3>
                  <ScoreRing score={d.overallScore} size="sm" />
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="text-muted-foreground line-clamp-2">{d.description}</p>
                <div className="flex items-center justify-between pt-2 border-t border-border/40">
                  <span className="text-muted-foreground">{d.state}</span>
                  <Button asChild variant="ocean" size="sm" className="h-7 text-xs">
                    <Link to="/destinations/$id" params={{ id: d.id }}>
                      View Radar <ChevronRight className="size-3 ml-0.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-12">
          <EmptyState message="You haven't bookmarked any beaches yet. Browse the map or search destinations to save favorites." />
        </div>
      )}
    </div>
  );
}
