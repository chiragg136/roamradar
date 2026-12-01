import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import {
  Compass,
  Filter,
  Gem,
  Landmark,
  Layers,
  MapPin,
  Navigation,
  Plus,
  Shield,
  Sparkles,
  Waves,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DESTINATIONS } from "@/data/destinations";
import { HIDDEN_GEMS } from "@/data/hiddenGemsData";
import { templeService } from "@/services/templeService";
import { distanceKm } from "@/services/mapsService";
import { useRoam } from "@/hooks/useRoam";
import type { Destination, Temple } from "@/types";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Interactive Coastal Safety & Temple Map | RoamRadar" },
      {
        name: "description",
        content:
          "Explore Indian beaches, seaside temples, and hidden gems on a live interactive GIS map with real-time ocean safety, crowd density, and navigation directions.",
      },
    ],
  }),
  component: MapPageRoute,
});

type MapFilter = "all" | "temples" | "beaches" | "safe" | "moderate" | "caution" | "gems";

function MapPageRoute() {
  const navigate = useNavigate();
  const { toggleFavorite, favorites } = useRoam();

  const [filter, setFilter] = useState<MapFilter>("all");
  const [selectedNearBeach, setSelectedNearBeach] = useState<string>("All");
  const [radiusKm, setRadiusKm] = useState<number>(100);

  const [MapContainer, setMapContainer] = useState<any>(null);
  const [TileLayer, setTileLayer] = useState<any>(null);
  const [Marker, setMarker] = useState<any>(null);
  const [Popup, setPopup] = useState<any>(null);
  const [L, setL] = useState<any>(null);
  const [mapStyle, setMapStyle] = useState<"dark" | "satellite" | "streets">("dark");

  useEffect(() => {
    let mounted = true;
    Promise.all([import("leaflet"), import("react-leaflet")]).then(([leaflet, reactLeaflet]) => {
      if (!mounted) return;
      setL(leaflet.default);
      setMapContainer(() => reactLeaflet.MapContainer);
      setTileLayer(() => reactLeaflet.TileLayer);
      setMarker(() => reactLeaflet.Marker);
      setPopup(() => reactLeaflet.Popup);

      // Fix Leaflet default marker icon paths
      const DefaultIcon = leaflet.default.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
      });
      leaflet.default.Marker.prototype.options.icon = DefaultIcon;
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Temples with verified coordinates
  const verifiedTemples = useMemo(() => templeService.getAllWithCoordinates(), []);

  // Filtered Destinations (Beaches)
  const filteredDestinations = useMemo(() => {
    if (filter === "temples") return [];
    if (filter === "gems") return [];
    return DESTINATIONS.filter((d) => {
      if (filter === "safe") return d.safetyScore >= 90;
      if (filter === "moderate") return d.safetyScore >= 80 && d.safetyScore < 90;
      if (filter === "caution") return d.safetyScore < 80;
      return true;
    });
  }, [filter]);

  // Filtered Temples by active filter and optional radius
  const filteredTemples = useMemo(() => {
    if (filter === "gems" || filter === "safe" || filter === "moderate" || filter === "caution") {
      return [];
    }

    let list = verifiedTemples;

    // Apply radius if selected
    if (selectedNearBeach !== "All") {
      const beach = DESTINATIONS.find((d) => d.id === selectedNearBeach);
      if (beach) {
        list = list.filter((t) => {
          const d = distanceKm([beach.latitude, beach.longitude], [t.latitudeApprox!, t.longitudeApprox!]);
          return d <= radiusKm;
        });
      }
    }

    return list;
  }, [filter, verifiedTemples, selectedNearBeach, radiusKm]);

  // Filtered Gems
  const filteredGems = useMemo(() => {
    if (filter === "temples" || filter === "safe" || filter === "moderate" || filter === "caution") {
      return [];
    }
    return HIDDEN_GEMS;
  }, [filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-mono font-semibold text-cyan-300 border border-cyan-500/20">
            <Compass className="size-3.5" /> Interactive Marine & Sacred Telemetry Map
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mt-1">
            Indian Coastline GIS Radar
          </h1>
          <p className="text-xs text-muted-foreground">
            Explore 35+ beaches, 80+ GPS verified seaside temples, and hidden coves plotted with live safety status.
          </p>
        </div>

        {/* Map Layer Filter Controls */}
        <div className="flex items-center gap-1.5 rounded-2xl bg-surface-2 p-1.5 border border-cyan-500/20 text-xs overflow-x-auto max-w-full">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-xl px-3 py-1.5 font-bold transition-all whitespace-nowrap ${
              filter === "all" ? "bg-cyan-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Layers ({filteredDestinations.length + filteredTemples.length + filteredGems.length})
          </button>
          <button
            onClick={() => setFilter("temples")}
            className={`rounded-xl px-3 py-1.5 font-bold transition-all whitespace-nowrap ${
              filter === "temples" ? "bg-amber-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            🛕 Temples ({verifiedTemples.length})
          </button>
          <button
            onClick={() => setFilter("beaches")}
            className={`rounded-xl px-3 py-1.5 font-bold transition-all whitespace-nowrap ${
              filter === "beaches" ? "bg-cyan-400 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            🌊 Beaches ({DESTINATIONS.length})
          </button>
          <button
            onClick={() => setFilter("safe")}
            className={`rounded-xl px-3 py-1.5 font-bold transition-all whitespace-nowrap ${
              filter === "safe" ? "bg-emerald-500 text-slate-950 shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            🟢 Safe (90+)
          </button>
          <button
            onClick={() => setFilter("gems")}
            className={`rounded-xl px-3 py-1.5 font-bold transition-all whitespace-nowrap ${
              filter === "gems" ? "bg-purple-500 text-white shadow" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            💎 Gems ({HIDDEN_GEMS.length})
          </button>
        </div>
      </div>

      {/* Proximity / Radius Filter Bar */}
      <div className="glass-strong rounded-2xl border border-cyan-500/20 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-semibold text-muted-foreground flex items-center gap-1.5">
            <MapPin className="size-3.5 text-cyan-400" /> Proximity Search:
          </span>
          <select
            value={selectedNearBeach}
            onChange={(e) => setSelectedNearBeach(e.target.value)}
            className="rounded-xl bg-surface-2 border border-border px-3 py-1 text-xs text-foreground focus:border-cyan-400"
          >
            <option value="All">All Coastal Areas (Whole India)</option>
            {DESTINATIONS.map((d) => (
              <option key={d.id} value={d.id}>
                Near {d.name} ({d.state})
              </option>
            ))}
          </select>

          {selectedNearBeach !== "All" && (
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Radius:</span>
              <select
                value={radiusKm}
                onChange={(e) => setRadiusKm(Number(e.target.value))}
                className="rounded-xl bg-surface-2 border border-border px-2.5 py-1 text-xs text-foreground"
              >
                <option value={25}>25 km</option>
                <option value={50}>50 km</option>
                <option value={100}>100 km</option>
                <option value={200}>200 km</option>
              </select>
              <button
                onClick={() => setSelectedNearBeach("All")}
                className="text-xs text-rose-400 hover:underline ml-2"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-emerald-400 inline-block" /> Safe Beach
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-amber-500 inline-block" /> 🛕 Coastal Temple
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2.5 rounded-full bg-purple-400 inline-block" /> 💎 Hidden Gem
          </span>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[650px] w-full overflow-hidden rounded-3xl border border-cyan-500/30 shadow-2xl glass-strong">
        {/* Style Switcher Pill */}
        <div className="absolute top-4 right-4 z-[400] flex items-center gap-1 rounded-2xl glass-strong border border-cyan-500/40 p-1 bg-slate-950/90 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMapStyle("dark")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-xl transition-all ${
              mapStyle === "dark"
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold"
                : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
            title="Esri World Dark Canvas"
          >
            <span>🌙</span>
            <span className="hidden sm:inline">Dark Radar</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle("satellite")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-xl transition-all ${
              mapStyle === "satellite"
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold"
                : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
            title="Esri World Satellite Imagery"
          >
            <span>🛰️</span>
            <span className="hidden sm:inline">Satellite</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle("streets")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-xl transition-all ${
              mapStyle === "streets"
                ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold"
                : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
            title="OpenStreetMap Standard"
          >
            <span>🗺️</span>
            <span className="hidden sm:inline">Streets</span>
          </button>
        </div>

        {!MapContainer || !TileLayer || !Marker || !Popup ? (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground font-mono">
            Loading Interactive Coastal & Temple GIS Radar Engine...
          </div>
        ) : (
          <MapContainer
            center={[15.4, 76.5]}
            zoom={5}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%", zIndex: 10 }}
          >
            {mapStyle === "dark" && (
              <>
                <TileLayer
                  key="map-dark-base"
                  attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
                  maxZoom={16}
                />
                <TileLayer
                  key="map-dark-ref"
                  attribution='&copy; Esri'
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
                  maxZoom={16}
                />
              </>
            )}

            {mapStyle === "satellite" && (
              <TileLayer
                key="map-satellite"
                attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                maxZoom={18}
              />
            )}

            {mapStyle === "streets" && (
              <TileLayer
                key="map-streets"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                maxZoom={19}
              />
            )}

            {/* Destination / Beach Markers */}
            {filteredDestinations.map((d) => {
              const color = d.safetyScore >= 90 ? "#10b981" : d.safetyScore >= 80 ? "#38bdf8" : "#f43f5e";
              const customIcon = L
                ? L.divIcon({
                    className: "custom-div-icon",
                    html: `<div style="background-color:${color}; width:18px; height:18px; border-radius:50%; border:2px solid white; box-shadow:0 0 10px ${color}; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="${d.name}"></div>`,
                    iconSize: [18, 18],
                    iconAnchor: [9, 9],
                  })
                : undefined;

              return (
                <Marker key={d.id} position={[d.latitude, d.longitude]} icon={customIcon}>
                  <Popup>
                    <div className="p-1 space-y-2 text-slate-950 font-sans max-w-xs">
                      <div className="flex items-center justify-between border-b pb-1">
                        <strong className="text-sm font-bold block">{d.name}</strong>
                        <span className="text-[10px] font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded">
                          {d.state}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">{d.description}</p>

                      <div className="grid grid-cols-4 gap-1 text-center text-[10px] bg-slate-100 p-1.5 rounded-lg font-mono">
                        <div>
                          <span className="block text-slate-500">Overall</span>
                          <strong className="text-cyan-700 font-bold">{d.overallScore}/100</strong>
                        </div>
                        <div>
                          <span className="block text-slate-500">Safety</span>
                          <strong className="text-emerald-700 font-bold">{d.safetyScore}</strong>
                        </div>
                        <div>
                          <span className="block text-slate-500">Crowd</span>
                          <strong className="text-sky-700 font-bold">{d.crowdScore}</strong>
                        </div>
                        <div>
                          <span className="block text-slate-500">Eco</span>
                          <strong className="text-teal-700 font-bold">{d.ecoScore}</strong>
                        </div>
                      </div>

                      <div className="flex gap-1 pt-1">
                        <button
                          onClick={() => navigate({ to: "/destinations/$id", params: { id: d.id } })}
                          className="flex-1 rounded bg-slate-900 py-1 text-[10px] font-bold text-white hover:bg-slate-800"
                        >
                          Explore Beach →
                        </button>
                        <button
                          onClick={() => navigate({ to: "/planner" })}
                          className="flex-1 rounded bg-cyan-600 py-1 text-[10px] font-bold text-white hover:bg-cyan-500"
                        >
                          Plan Trip
                        </button>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

            {/* Temple Radar Markers */}
            {filteredTemples.map((temple) => {
              if (temple.latitudeApprox === null || temple.longitudeApprox === null) return null;

              const customTempleIcon = L
                ? L.divIcon({
                    className: "custom-temple-icon",
                    html: `<div style="background: linear-gradient(135deg, #f59e0b, #d97706); width:28px; height:28px; border-radius:50%; border:2px solid #ffffff; box-shadow:0 0 14px rgba(245, 158, 11, 0.8); display:flex; align-items:center; justify-content:center; font-size:13px; cursor:pointer;" class="hover:scale-125 transition-transform" title="${temple.templeName}">🛕</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14],
                  })
                : undefined;

              return (
                <Marker
                  key={temple.templeId}
                  position={[temple.latitudeApprox, temple.longitudeApprox]}
                  icon={customTempleIcon}
                >
                  <Popup>
                    <div className="p-1 space-y-2 text-slate-950 font-sans max-w-xs">
                      <div className="flex items-center justify-between border-b pb-1">
                        <strong className="text-sm font-bold text-amber-800 block truncate">
                          🛕 {temple.templeName}
                        </strong>
                        <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                          {temple.coastalCategory.replace("_", " ")}
                        </span>
                      </div>

                      {temple.image && (
                        <img
                          src={temple.image}
                          alt={temple.templeName}
                          className="h-24 w-full rounded-md object-cover"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg";
                          }}
                        />
                      )}

                      <div className="text-[11px] text-slate-700 font-medium">
                        Lord {temple.primaryDeity} · {temple.cityOrArea}, {temple.stateUt}
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        {temple.description}
                      </p>

                      <div className="text-[10px] text-slate-500 bg-slate-100 p-1.5 rounded">
                        <strong>Visiting:</strong> {temple.openingHours.includes("Verify") ? "Local temple hours" : temple.openingHours}
                      </div>

                      <div className="flex gap-1 pt-1">
                        <button
                          onClick={() => navigate({ to: "/temples/$templeId", params: { templeId: temple.templeId } })}
                          className="flex-1 rounded bg-amber-600 py-1 text-[10px] font-bold text-white hover:bg-amber-500"
                        >
                          View Temple Details →
                        </button>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${temple.latitudeApprox},${temple.longitudeApprox}`}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded bg-slate-900 px-2 py-1 text-[10px] font-bold text-white hover:bg-slate-800 flex items-center gap-1"
                        >
                          <Navigation className="size-3" /> Directions
                        </a>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

            {/* Hidden Gem Markers */}
            {filteredGems.map((gem) => {
              const customGemIcon = L
                ? L.divIcon({
                    className: "custom-gem-icon",
                    html: `<div style="background-color:#9333ea; width:20px; height:20px; border-radius:50%; border:2px solid white; box-shadow:0 0 12px #9333ea; display:flex; align-items:center; justify-content:center; font-size:10px; cursor:pointer;" title="${gem.name}">💎</div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10],
                  })
                : undefined;

              return (
                <Marker key={gem.id} position={[gem.latitude, gem.longitude]} icon={customGemIcon}>
                  <Popup>
                    <div className="p-1 space-y-2 text-slate-950 font-sans max-w-xs">
                      <div className="flex items-center justify-between border-b pb-1">
                        <strong className="text-sm font-bold text-purple-700 block">💎 {gem.name}</strong>
                        <span className="text-[10px] font-mono font-bold bg-purple-100 px-1.5 py-0.5 rounded text-purple-800">
                          Score: {gem.gemScore}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">{gem.description}</p>
                      <button
                        onClick={() => navigate({ to: "/hidden-gems" })}
                        className="w-full rounded bg-purple-600 py-1 text-[10px] font-bold text-white hover:bg-purple-500"
                      >
                        View Gem Details →
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        )}
      </div>
    </div>
  );
}
