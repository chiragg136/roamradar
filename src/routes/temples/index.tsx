import { useState, useMemo } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Eye,
  Filter,
  Heart,
  HelpCircle,
  Info,
  Landmark,
  Layers,
  MapPin,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  Waves,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { templeService } from "@/services/templeService";
import { DESTINATIONS } from "@/data/destinations";
import { useRoam } from "@/hooks/useRoam";
import type { Temple, TempleRecommendation } from "@/types";
import { toast } from "sonner";

export const Route = createFileRoute("/temples/")({
  head: () => ({
    meta: [
      { title: "Temple Radar — Sacred Coastal Temple Tourism | RoamRadar" },
      {
        name: "description",
        content:
          "Discover 190+ historic seaside, coastal, and island temples across India. Search by deity, state, coastal category, and integrate with coastal itineraries.",
      },
    ],
  }),
  component: TempleRadarDiscoveryPage,
});

const UPCOMING_FESTIVALS = [
  {
    temple: "Shree Jagannath Temple, Puri",
    festival: "Ratha Yatra (Chariot Procession)",
    season: "June – July (Ashadha Shukla Dwitiya)",
    significance: "Grand journey of the three deities to Gundicha Temple on massive wooden chariots.",
    guidance: "Expect high pilgrimage volumes. Strict barricaded queues and free municipal hydration shelters.",
  },
  {
    temple: "Somnath Temple, Prabhas Patan",
    festival: "Maha Shivaratri & Kartika Purnima",
    season: "February – March / November",
    significance: "Night-long Maha Puja of the first Jyotirlinga along the Arabian Sea.",
    guidance: "Special darshan timings extended past midnight. Ocean walkway access regulated after dusk.",
  },
  {
    temple: "Murudeshwar Temple, Karnataka",
    festival: "Maha Shivaratri Festival",
    season: "February – March",
    significance: "Atmalinga Abhishek on Kanduka Hill surrounded on three sides by ocean waves.",
    guidance: "Raja Gopura elevator operates with timed slot tokens during peak festival days.",
  },
  {
    temple: "Tiruchendur Murugan Temple, Tamil Nadu",
    festival: "Kanda Sashti Soorasamharam",
    season: "October – November",
    significance: "Dramatic re-enactment of Lord Murugan's triumph on the seashore sands.",
    guidance: "Devotees observe 6-day fasting. Ocean bathing allowed only within marked safe zones.",
  },
  {
    temple: "Ganpatipule Temple, Maharashtra",
    festival: "Ganesh Chaturthi & Angarika Chaturthi",
    season: "August – September",
    significance: "Procession of the silver palanquin along the shoreline at sunset.",
    guidance: "High tide advisories issued by local police. Swimming prohibited during evening aarti.",
  },
];

const VISITOR_RULES = [
  {
    title: "Traditional Dress Code",
    desc: "Most traditional coastal shrines (especially in Kerala, Tamil Nadu, and Puri) require traditional attire: Dhoti/Mundu for men (upper garments often removed), Sarees/Salwar for women. Western beachwear strictly forbidden inside sanctum.",
  },
  {
    title: "Mobile Phones & Photography",
    desc: "Electronic devices, cameras, and leather articles are strictly prohibited inside the inner sanctum (Garbhagriha). Locker facilities available at temple reception counters.",
  },
  {
    title: "Ocean & Temple Tank Rituals",
    desc: "When participating in holy sea baths (Papanasam/Teertham), observe lifeguard flags and never venture into deep surf alone.",
  },
  {
    title: "Respectful Verification",
    desc: "Timings for special darshan, pujas, and prasad distribution vary with regional calendars and festivals. Always verify locally with temple trust offices.",
  },
];

function TempleRadarDiscoveryPage() {
  const { favorites, toggleFavorite } = useRoam();
  const navigate = useNavigate();

  // Filters & Search
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDeity, setSelectedDeity] = useState("All");
  const [onlyVerifiedCoords, setOnlyVerifiedCoords] = useState(false);
  const [sortBy, setSortBy] = useState<"name" | "state" | "id">("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Recommendation Simulator Widget
  const [recDeity, setRecDeity] = useState("Shiva");
  const [recState, setRecState] = useState("All");
  const [recInterests, setRecInterests] = useState<string[]>(["Architecture", "Spiritual"]);

  // Load distinct lists
  const states = useMemo(() => templeService.getDistinctStates(), []);
  const categories = useMemo(() => templeService.getDistinctCategories(), []);
  const deities = useMemo(() => templeService.getDistinctDeities().slice(0, 15), []);

  // Filtered Temples
  const temples = useMemo(() => {
    let result = templeService.search(query, {
      state: selectedState,
      coastalCategory: selectedCategory,
      deity: selectedDeity,
      onlyVerifiedCoords,
    });

    return result.sort((a, b) => {
      if (sortBy === "name") return a.templeName.localeCompare(b.templeName);
      if (sortBy === "state") return a.stateUt.localeCompare(b.stateUt);
      return a.templeId.localeCompare(b.templeId);
    });
  }, [query, selectedState, selectedCategory, selectedDeity, onlyVerifiedCoords, sortBy]);

  // Recommendations
  const recommendations = useMemo(() => {
    return templeService.getRecommendations({
      preferredDeity: recDeity,
      state: recState,
      interests: recInterests,
      hasCoordsOnly: false,
      limit: 3,
    });
  }, [recDeity, recState, recInterests]);

  const toggleInterest = (interest: string) => {
    setRecInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-12">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-slate-950 via-amber-950/20 to-slate-900 p-8 sm:p-12 shadow-2xl">
        <div className="absolute right-0 top-0 -mr-16 -mt-16 size-80 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-amber-300 border border-amber-500/20">
            <Landmark className="size-3.5 text-amber-400" /> Temple Radar · India's Coastal Sacred Heritage
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-sans">
            Coastal Temples & <span className="text-amber-400">Sacred Horizons</span>
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Explore 190+ historic sea-facing sanctums, island tirthas, and coastal heritage temples across
            India's Arabian Sea and Bay of Bengal shores. Discover verified deities, opening rules,
            festivals, and coastal travel connections.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              asChild
              variant="ocean"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20"
            >
              <Link to="/map">
                <MapPin className="mr-1.5 size-4" /> View Temples on Map
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-amber-500/30 text-amber-300 hover:bg-amber-500/10 rounded-xl"
            >
              <Link to="/planner">
                <Sparkles className="mr-1.5 size-4 text-amber-400" /> AI Pilgrimage Planner
              </Link>
            </Button>
            <div className="flex items-center gap-2 rounded-xl bg-slate-900/80 border border-white/10 px-3.5 py-2 text-xs font-mono text-emerald-400">
              <CheckCircle2 className="size-4 text-emerald-400" /> 191 Coastal Shrines Active
            </div>
          </div>
        </div>
      </div>

      {/* AI Temple Recommendation Synthesizer */}
      <section className="glass-strong rounded-3xl border border-cyan-500/20 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
              <Sparkles className="size-3.5" /> Deterministic AI Temple Recommendations
            </div>
            <h2 className="text-xl font-bold text-foreground mt-1">
              Personalized Spiritual Coastal Match
            </h2>
            <p className="text-xs text-muted-foreground">
              Transparent multi-parameter matching based on your sacred preferences, deity devotion, and coastal proximity.
            </p>
          </div>

          {/* Quick Deity Select */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">Preferred Deity:</span>
            <select
              value={recDeity}
              onChange={(e) => setRecDeity(e.target.value)}
              className="rounded-xl bg-surface-2 border border-border px-3 py-1.5 text-xs text-foreground focus:border-amber-400"
            >
              <option value="Shiva">Lord Shiva (Jyotirlinga / Mahadev)</option>
              <option value="Krishna">Lord Krishna (Dwarka / Udupi)</option>
              <option value="Jagannath">Lord Jagannath (Puri)</option>
              <option value="Ganesha">Lord Ganesha (Ganpatipule)</option>
              <option value="Vishnu">Lord Vishnu (Padmanabhaswamy)</option>
              <option value="Murugan">Lord Murugan (Tiruchendur)</option>
              <option value="Bhagavathy">Devi / Bhagavathy (Kanyakumari)</option>
            </select>
          </div>
        </div>

        {/* Interest Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground mr-1">Interests:</span>
          {["Architecture", "Spiritual", "Festivals", "Sea-facing", "Ancient Heritage"].map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => toggleInterest(interest)}
              className={`rounded-full px-3 py-1 text-xs font-mono transition-all ${
                recInterests.includes(interest)
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "bg-surface-2 text-muted-foreground hover:text-foreground border border-white/5"
              }`}
            >
              {interest}
            </button>
          ))}
        </div>

        {/* Recommendations Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {recommendations.map(({ temple, matchScore, matchReasons }) => (
            <div
              key={temple.templeId}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-surface-1 hover:border-amber-500/40 transition-all p-4 shadow-lg hover:shadow-amber-500/10"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-300 border border-amber-500/20">
                    {matchScore}% Match
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {temple.coastalCategory.replace("_", " ")}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={temple.image}
                    alt={temple.templeName}
                    className="size-14 rounded-xl object-cover shrink-0 border border-white/10"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg";
                    }}
                  />
                  <div className="overflow-hidden">
                    <h3 className="font-bold text-sm text-foreground truncate group-hover:text-amber-300 transition-colors">
                      {temple.templeName}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {temple.cityOrArea}, {temple.stateUt}
                    </p>
                    <span className="text-[10px] text-amber-400 font-mono">
                      Deity: Lord {temple.primaryDeity}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1 text-[11px] text-muted-foreground/90">
                  {matchReasons.map((r, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="size-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-2 border-t border-white/5 flex gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="flex-1 text-xs border-amber-500/30 text-amber-300 hover:bg-amber-500/10"
                >
                  <Link to="/temples/$templeId" params={{ templeId: temple.templeId }}>
                    View Shrine →
                  </Link>
                </Button>
                {temple.latitudeApprox && temple.longitudeApprox && (
                  <Button
                    asChild
                    size="sm"
                    variant="ghost"
                    className="text-xs text-muted-foreground hover:text-cyan-300"
                  >
                    <Link to="/map">Map</Link>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Database Filter & Search Bar */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400">
              <Compass className="size-3.5" /> Indian Coastal Temple Database
            </div>
            <h2 className="text-2xl font-black text-foreground">
              Search & Filter Shrines ({temples.length} found)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-xl bg-surface-2 border border-border px-3 py-1.5 text-xs text-foreground"
            >
              <option value="name">Temple Name (A-Z)</option>
              <option value="state">State / UT</option>
              <option value="id">Temple ID (Original Order)</option>
            </select>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="glass-strong rounded-3xl border border-cyan-500/20 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by temple name, deity (Shiva, Krishna, Ganesha), city, state..."
                className="pl-10 rounded-xl bg-surface-2 border-border text-sm w-full"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="rounded-xl bg-surface-2 border border-border px-3 py-2 text-xs text-foreground flex-1 sm:w-44"
              >
                <option value="All">All States / UTs</option>
                {states.filter((s) => s !== "All").map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-xl bg-surface-2 border border-border px-3 py-2 text-xs text-foreground flex-1 sm:w-40"
              >
                <option value="All">All Regions</option>
                {categories.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c}>
                    {c.replace("_", " ")}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Deity Filter Pills & Verified Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground font-semibold mr-1">Deity:</span>
              {["All", "Shiva", "Krishna", "Ganesha", "Vishnu", "Murugan", "Bhagavathy", "Rama"].map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDeity(d)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-mono transition-colors ${
                    selectedDeity === d
                      ? "bg-amber-500 text-slate-950 font-bold"
                      : "bg-surface-2 text-muted-foreground hover:text-foreground border border-white/5"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-muted-foreground hover:text-foreground">
              <input
                type="checkbox"
                checked={onlyVerifiedCoords}
                onChange={(e) => setOnlyVerifiedCoords(e.target.checked)}
                className="rounded border-border bg-surface-2 text-cyan-500 focus:ring-0"
              />
              <span>With GPS Coordinates Only</span>
            </label>
          </div>
        </div>

        {/* Temple Cards Grid */}
        {temples.length === 0 ? (
          <div className="glass-strong rounded-3xl p-12 text-center space-y-4">
            <Landmark className="mx-auto size-12 text-muted-foreground/40" />
            <h3 className="text-lg font-bold text-foreground">No Temple Matches Found</h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              We couldn't find any temples matching your current search parameters. Try clearing some filters or searching for "Shiva" or "Gujarat".
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setSelectedState("All");
                setSelectedCategory("All");
                setSelectedDeity("All");
                setOnlyVerifiedCoords(false);
              }}
              className="rounded-xl border-cyan-500/30 text-cyan-300"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {temples.map((temple) => {
              const isFav = favorites.includes(temple.templeId);
              const hasCoords = temple.latitudeApprox !== null && temple.longitudeApprox !== null;

              return (
                <div
                  key={temple.templeId}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-md hover:border-amber-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5"
                >
                  <div>
                    {/* Image with Badges */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                      <img
                        src={temple.image}
                        alt={temple.templeName}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-mono font-bold text-amber-300 backdrop-blur-md border border-amber-500/30">
                          {temple.coastalCategory.replace("_", " ")}
                        </span>
                        {hasCoords ? (
                          <span className="rounded-full bg-emerald-950/80 px-2.5 py-1 text-[10px] font-mono font-bold text-emerald-300 backdrop-blur-md border border-emerald-500/30 flex items-center gap-1">
                            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" /> GPS Verified
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-900/90 px-2 py-0.5 text-[9px] font-mono text-muted-foreground border border-white/10">
                            Coords Pending
                          </span>
                        )}
                      </div>

                      {/* Favorite Button */}
                      <button
                        type="button"
                        onClick={() => toggleFavorite(temple.templeId)}
                        className={`absolute top-3 right-3 flex size-8 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
                          isFav
                            ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                            : "bg-slate-950/60 text-white/80 hover:bg-slate-900 hover:text-white"
                        }`}
                        aria-label="Save to favorites"
                      >
                        <Heart className={`size-4 ${isFav ? "fill-white" : ""}`} />
                      </button>

                      {/* Bottom Info on Image */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-[11px] font-mono text-amber-400 font-bold block truncate">
                          Lord {temple.primaryDeity}
                        </span>
                        <h3 className="text-lg font-bold text-white leading-tight truncate">
                          {temple.templeName}
                        </h3>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center text-xs text-muted-foreground gap-1.5">
                        <MapPin className="size-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">
                          {temple.cityOrArea}, {temple.stateUt}
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {temple.description}
                      </p>

                      {/* Timings & Fee */}
                      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono bg-surface-2/60 p-2.5 rounded-xl border border-white/5">
                        <div>
                          <span className="text-muted-foreground block text-[10px]">Hours:</span>
                          <span className="text-foreground truncate block">
                            {temple.openingHours.includes("Verify") ? "Local Temple Hours" : temple.openingHours}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block text-[10px]">Entry Fee:</span>
                          <span className="text-foreground truncate block">
                            {temple.entryFeeInr.includes("Verify") ? "Free / Donation" : temple.entryFeeInr}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="p-5 pt-0 flex items-center gap-2">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold text-xs"
                    >
                      <Link to="/temples/$templeId" params={{ templeId: temple.templeId }}>
                        Inspect Shrine →
                      </Link>
                    </Button>
                    {hasCoords && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="rounded-xl border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 text-xs"
                      >
                        <Link to="/map">
                          <MapPin className="size-3.5 mr-1" /> Map
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Festivals & Seasonal Guidance (Feature 1.G) */}
      <section className="glass-strong rounded-3xl border border-amber-500/20 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
          <Calendar className="size-4" /> Sacred Coastal Temple Festivals & Visitor Calendar
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-2xl font-black text-foreground">
            Upcoming Festivals & Seasonal Pilgrimage Guidance
          </h2>
          <span className="text-[11px] font-mono text-muted-foreground bg-surface-2 px-3 py-1 rounded-full border border-white/5">
            Lunisolar Calendar Dependent
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_FESTIVALS.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-surface-1 p-5 space-y-3 relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">{f.season}</span>
                <span className="text-[10px] text-muted-foreground">Notice</span>
              </div>
              <h3 className="text-base font-bold text-foreground leading-tight">
                {f.festival}
              </h3>
              <p className="text-xs text-amber-300/90 font-medium">
                {f.temple}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {f.significance}
              </p>
              <div className="rounded-xl bg-amber-500/10 p-2.5 border border-amber-500/20 text-[11px] text-amber-200">
                <strong>Visitor Advisory:</strong> {f.guidance}
              </div>
            </div>
          ))}
        </div>

        {/* Visitor Rules & Etiquette Grid */}
        <div className="mt-8 pt-8 border-t border-border/60 space-y-4">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Shield className="size-4 text-cyan-400" /> Sacred Heritage Etiquette & Coastal Rules
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISITOR_RULES.map((rule, idx) => (
              <div key={idx} className="rounded-2xl bg-surface-2/70 p-4 border border-white/5 space-y-2">
                <h4 className="text-xs font-bold text-foreground font-mono flex items-center gap-1.5">
                  <Info className="size-3.5 text-cyan-400" /> {rule.title}
                </h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
