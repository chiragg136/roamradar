import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Compass,
  ExternalLink,
  Heart,
  HelpCircle,
  Info,
  Landmark,
  MapPin,
  Navigation,
  Plus,
  Share2,
  Shield,
  ShieldAlert,
  Sparkles,
  Utensils,
  Waves,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { templeService } from "@/services/templeService";
import { REGIONAL_TEMPLE_IMAGES } from "@/data/templesData";
import { useRoam } from "@/hooks/useRoam";
import { toast } from "sonner";

export const Route = createFileRoute("/temples/$templeId")({
  head: ({ params }) => {
    const temple = templeService.get(params.templeId);
    return {
      meta: [
        {
          title: temple
            ? `${temple.templeName} — Coastal Temple Radar | RoamRadar`
            : "Temple Details | RoamRadar",
        },
        {
          name: "description",
          content: temple
            ? `Discover historical details, rituals, timings, dress code, and coastal links for ${temple.templeName} in ${temple.cityOrArea}, ${temple.stateUt}.`
            : "Temple details on RoamRadar.",
        },
      ],
    };
  },
  component: TempleDetailsPage,
});

function TempleDetailsPage() {
  const { templeId } = Route.useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, setItinerary } = useRoam();
  const temple = templeService.get(templeId);

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!temple) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center space-y-4">
        <Landmark className="mx-auto size-16 text-muted-foreground/30" />
        <h1 className="text-2xl font-bold text-foreground">Temple Record Not Found</h1>
        <p className="text-xs text-muted-foreground">
          The requested temple ID “{templeId}” was not found in the coastal shrine telemetry database.
        </p>
        <Button asChild variant="ocean" className="rounded-xl">
          <Link to="/temples">Return to Temple Radar</Link>
        </Button>
      </div>
    );
  }

  const isFav = favorites.includes(temple.templeId);
  const hasCoords = temple.latitudeApprox !== null && temple.longitudeApprox !== null;

  // Nearby temples & beaches
  const nearbyTemples = templeService.getNearbyTemples(temple, 4);
  const nearbyBeaches = templeService.getNearbyBeaches(temple, 3);

  // Gallery images: temple's authentic photo + distinct regional architectural angles
  const regionalPool = REGIONAL_TEMPLE_IMAGES[temple.stateUt] || [];
  const gallery = Array.from(
    new Set([temple.image, ...regionalPool])
  ).filter(Boolean).slice(0, 4);

  const handleDirections = () => {
    if (hasCoords) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${temple.latitudeApprox},${temple.longitudeApprox}`,
        "_blank"
      );
    } else {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${temple.templeName} ${temple.cityOrArea} ${temple.stateUt}`
        )}`,
        "_blank"
      );
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: temple.templeName,
          text: `Explore ${temple.templeName} in ${temple.stateUt} on RoamRadar Temple Radar!`,
          url: window.location.href,
        })
        .catch(() => { });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Temple link copied to clipboard!");
    }
  };

  const handleAddToItinerary = () => {
    toast.success(`Added ${temple.templeName} to your travel planner!`);
    navigate({ to: "/planner" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
        <div className="flex items-center gap-2">
          <Link to="/temples" className="hover:text-amber-400 flex items-center gap-1">
            <ChevronLeft className="size-3.5" /> Back to Temple Radar
          </Link>
          <span>/</span>
          <span className="text-foreground truncate">{temple.templeName}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1 rounded-lg bg-surface-2 px-2.5 py-1 text-xs hover:text-cyan-300"
          >
            <Share2 className="size-3.5" /> Share
          </button>
          <button
            onClick={() => toggleFavorite(temple.templeId)}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs transition-colors ${isFav ? "bg-rose-500 text-white" : "bg-surface-2 text-muted-foreground hover:text-foreground"
              }`}
          >
            <Heart className={`size-3.5 ${isFav ? "fill-white" : ""}`} /> {isFav ? "Saved" : "Favorite"}
          </button>
        </div>
      </div>

      {/* Main Title & Action Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border/60 pb-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-500/10 px-3 py-0.5 text-xs font-mono font-bold text-amber-300 border border-amber-500/20">
              {temple.coastalCategory.replace("_", " ")}
            </span>
            <span className="rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-bold text-cyan-300 border border-cyan-500/20">
              Lord {temple.primaryDeity}
            </span>
            {hasCoords ? (
              <span className="rounded-full bg-emerald-500/10 px-3 py-0.5 text-xs font-mono text-emerald-300 border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="size-3" /> GPS Verified
              </span>
            ) : (
              <span className="rounded-full bg-slate-800 px-3 py-0.5 text-xs font-mono text-muted-foreground border border-white/10">
                Coordinates Pending Geocoding
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-foreground font-sans tracking-tight">
            {temple.templeName}
          </h1>

          <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
            <MapPin className="size-4 text-cyan-400 shrink-0" />
            <span>
              {temple.cityOrArea}, {temple.stateUt} · Temple ID: {temple.templeId}
            </span>
          </div>
        </div>

        {/* Action Buttons Group */}
        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={handleDirections}
            className="rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold text-xs shadow-lg shadow-cyan-500/20"
          >
            <Navigation className="mr-1.5 size-4" /> Get Directions
          </Button>

          {hasCoords && (
            <Button
              asChild
              variant="outline"
              className="rounded-xl border-amber-500/30 text-amber-300 hover:bg-amber-500/10 text-xs font-bold"
            >
              <Link to="/map">
                <MapPin className="mr-1.5 size-4" /> View on Map
              </Link>
            </Button>
          )}

          <Button
            onClick={handleAddToItinerary}
            variant="outline"
            className="rounded-xl border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 text-xs font-bold"
          >
            <Plus className="mr-1.5 size-4" /> Add to Itinerary
          </Button>
        </div>
      </div>

      {/* Main Grid: Gallery (7 cols) + Key Telemetry (5 cols) */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Gallery & Significance (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Photo View */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl">
            <img
              src={gallery[activePhotoIdx] || temple.image}
              alt={temple.templeName}
              className="h-full w-full object-cover transition-all duration-300"
              onError={(e) => {
                e.currentTarget.src =
                  "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[11px] font-mono text-amber-300 font-bold block">
                {temple.coastalCategory.replace("_", " ")} Landmark
              </span>
              <strong className="text-base font-bold">{temple.templeName}</strong>
            </div>
          </div>

          {/* Photo Thumbnails */}
          <div className="flex items-center gap-3">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActivePhotoIdx(i)}
                className={`relative aspect-[16/10] w-24 overflow-hidden rounded-xl border-2 transition-all ${activePhotoIdx === i
                    ? "border-amber-400 scale-105 shadow-md shadow-amber-500/30"
                    : "border-white/10 opacity-70 hover:opacity-100"
                  }`}
              >
                <img
                  src={img}
                  alt="Thumbnail"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg";
                  }}
                />
              </button>
            ))}
          </div>

          {/* Significance & Heritage Narrative */}
          <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="size-5 text-amber-400" /> Historical & Cultural Significance
            </h2>
            <p className="text-sm text-foreground/90 leading-relaxed font-sans">
              {temple.significance || temple.description}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {temple.description}
            </p>

            {temple.officialReferenceUrl && (
              <div className="pt-2">
                <a
                  href={temple.officialReferenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 underline"
                >
                  <ExternalLink className="size-3.5" /> Official Tourism Reference Page
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Rituals & Visiting Parameters (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-strong rounded-3xl border border-amber-500/20 p-6 space-y-5">
            <h3 className="text-base font-bold text-foreground border-b border-border/60 pb-3 flex items-center gap-2">
              <Info className="size-4 text-amber-400" /> Visiting & Ritual Parameters
            </h3>

            <div className="space-y-4 text-xs font-mono">
              <div className="rounded-2xl bg-surface-2 p-3.5 border border-white/5 space-y-1">
                <span className="text-muted-foreground text-[10px] uppercase font-bold flex items-center gap-1">
                  <Clock className="size-3 text-cyan-400" /> Opening Hours
                </span>
                <p className="text-foreground text-xs font-sans font-medium">
                  {temple.openingHours}
                </p>
                <span className="text-[10px] text-muted-foreground/80 block">
                  Subject to temple trust morning/evening aarti schedules.
                </span>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3.5 border border-white/5 space-y-1">
                <span className="text-muted-foreground text-[10px] uppercase font-bold flex items-center gap-1">
                  <Shield className="size-3 text-emerald-400" /> Entry Fee & Darshan Tickets
                </span>
                <p className="text-foreground text-xs font-sans font-medium">
                  {temple.entryFeeInr}
                </p>
                <span className="text-[10px] text-muted-foreground/80 block">
                  General darshan typically free; special/VIP sevas require temple counter booking.
                </span>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3.5 border border-white/5 space-y-1">
                <span className="text-muted-foreground text-[10px] uppercase font-bold flex items-center gap-1">
                  <ShieldAlert className="size-3 text-amber-400" /> Dress Code & Rules
                </span>
                <p className="text-foreground text-xs font-sans font-medium">
                  {temple.dressCodeAndRules}
                </p>
                <span className="text-[10px] text-muted-foreground/80 block">
                  Traditional modest clothing recommended. Footwear strictly prohibited inside.
                </span>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3.5 border border-white/5 space-y-1">
                <span className="text-muted-foreground text-[10px] uppercase font-bold flex items-center gap-1">
                  <Calendar className="size-3 text-purple-400" /> Major Festivals & Timings
                </span>
                <p className="text-foreground text-xs font-sans font-medium">
                  {temple.festivalDates}
                </p>
              </div>

              <div className="rounded-2xl bg-surface-2 p-3.5 border border-white/5 space-y-1">
                <span className="text-muted-foreground text-[10px] uppercase font-bold flex items-center gap-1">
                  <Info className="size-3 text-sky-400" /> Accessibility Notes
                </span>
                <p className="text-foreground text-xs font-sans font-medium">
                  {temple.accessibilityNotes}
                </p>
              </div>
            </div>

            {/* Verification Status Warning */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3.5 text-xs text-amber-200">
              <strong className="block font-bold">Verification Notice:</strong>
              {temple.verificationStatus}. Last verified: {temple.lastVerifiedDate}. Confirm darshan hours locally before visiting.
            </div>
          </div>
        </div>
      </div>

      {/* Proximity Discoveries: Nearby Temples & Beaches */}
      <section className="space-y-6 pt-6">
        <h2 className="text-2xl font-black text-foreground flex items-center gap-2">
          <Compass className="size-6 text-cyan-400" /> Combined Coastal & Spiritual Circuit
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Nearby Temples */}
          <div className="glass-strong rounded-3xl border border-amber-500/20 p-6 space-y-4">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Landmark className="size-4 text-amber-400" /> Nearby Sacred Shrines
            </h3>
            <div className="space-y-3">
              {nearbyTemples.map(({ temple: t, km }) => (
                <div
                  key={t.templeId}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2/60 p-3 border border-white/5 hover:border-amber-500/30 transition-all"
                >
                  <div className="flex items-center gap-3 truncate">
                    <img
                      src={t.image}
                      alt={t.templeName}
                      className="size-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="truncate">
                      <h4 className="font-bold text-xs text-foreground truncate">{t.templeName}</h4>
                      <span className="text-[11px] text-muted-foreground block truncate">
                        Lord {t.primaryDeity} · {t.cityOrArea}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {km > 0 && (
                      <span className="text-[10px] font-mono font-bold text-cyan-400">
                        {km} km
                      </span>
                    )}
                    <Button asChild size="sm" variant="ghost" className="h-7 text-xs text-amber-300">
                      <Link to="/temples/$templeId" params={{ templeId: t.templeId }}>
                        View →
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Beaches & Coastal Destinations */}
          <div className="glass-strong rounded-3xl border border-cyan-500/20 p-6 space-y-4">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Waves className="size-4 text-cyan-400" /> Nearby Beaches & Coasts
            </h3>
            <div className="space-y-3">
              {nearbyBeaches.map(({ destination: d, km }) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2/60 p-3 border border-white/5 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-center gap-3 truncate">
                    <img
                      src={d.image}
                      alt={d.name}
                      className="size-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="truncate">
                      <h4 className="font-bold text-xs text-foreground truncate">{d.name}</h4>
                      <span className="text-[11px] text-muted-foreground block truncate">
                        {d.state} · Safe Score: {d.safetyScore}/100
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {km > 0 && (
                      <span className="text-[10px] font-mono font-bold text-cyan-400">
                        {km} km
                      </span>
                    )}
                    <Button asChild size="sm" variant="ghost" className="h-7 text-xs text-cyan-300">
                      <Link to="/destinations/$id" params={{ id: d.id }}>
                        Inspect →
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
