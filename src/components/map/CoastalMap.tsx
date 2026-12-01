import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Destination } from "@/types";
import { ScoreRing } from "@/components/ui-kit/ScoreRing";
import { crowdService } from "@/services/crowdService";
import { Button } from "@/components/ui/button";

interface Props {
  destinations: Destination[];
  selectedId: string | null;
  onSelect: (dest: Destination) => void;
}

function MapController({
  useMap,
  selectedDest,
}: {
  useMap: () => any;
  selectedDest: Destination | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (selectedDest && map) {
      map.flyTo([selectedDest.latitude, selectedDest.longitude], 9, {
        duration: 1.2,
      });
    }
  }, [selectedDest, map]);
  return null;
}

export function CoastalMap({ destinations, selectedId, onSelect }: Props) {
  const [isClient, setIsClient] = useState(false);
  const [LeafletModule, setLeafletModule] = useState<any>(null);
  const [mapStyle, setMapStyle] = useState<"dark" | "satellite" | "streets">("dark");

  useEffect(() => {
    setIsClient(true);
    // Dynamically load leaflet & react-leaflet
    Promise.all([
      import("leaflet"),
      import("react-leaflet"),
      import("leaflet/dist/leaflet.css"),
    ]).then(([L, RL]) => {
      // Fix Leaflet marker icons default assets in React
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      setLeafletModule({ L, ...RL });
    });
  }, []);

  const selectedDest = destinations.find((d) => d.id === selectedId) || null;

  if (!isClient || !LeafletModule) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-950 text-cyan-400">
        <div className="flex flex-col items-center space-y-3">
          <div className="size-8 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent" />
          <span className="text-xs font-mono">Initializing Coastal Radar Map Engine...</span>
        </div>
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup, useMap } = LeafletModule;

  // Center of India's coast
  const center: [number, number] = [15.2993, 74.124];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Map Layer Style Switcher Pill */}
      <div className="absolute top-20 right-4 z-[400] flex items-center gap-1 rounded-2xl glass-strong border border-cyan-500/40 p-1 bg-slate-950/90 shadow-2xl backdrop-blur-md">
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

      <MapContainer
        center={center}
        zoom={6}
        scrollWheelZoom={true}
        className="h-full w-full z-0 bg-slate-950"
      >
        <MapController useMap={useMap} selectedDest={selectedDest} />

        {/* Free Basemap Layers (No API Key Required) */}
        {mapStyle === "dark" && (
          <>
            <TileLayer
              key="dark-base"
              attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
              maxZoom={16}
            />
            <TileLayer
              key="dark-ref"
              attribution='&copy; Esri'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
              maxZoom={16}
            />
          </>
        )}

        {mapStyle === "satellite" && (
          <TileLayer
            key="satellite"
            attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            maxZoom={18}
          />
        )}

        {mapStyle === "streets" && (
          <TileLayer
            key="streets"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
        )}

        {destinations.map((d) => {
          const customIcon = LeafletModule.L.divIcon({
            className: "custom-map-pin",
            html: `<div class="relative flex items-center justify-center size-7 rounded-full bg-slate-950 border-2 ${
              d.safetyScore >= 90
                ? "border-emerald-400 text-emerald-400 shadow-emerald-500/50"
                : d.safetyScore >= 80
                ? "border-cyan-400 text-cyan-400 shadow-cyan-500/50"
                : "border-amber-400 text-amber-400 shadow-amber-500/50"
            } shadow-lg font-bold text-[10px] font-mono hover:scale-125 transition-transform">
              ${d.overallScore}
            </div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          });

          return (
            <Marker
              key={d.id}
              position={[d.latitude, d.longitude]}
              icon={customIcon}
              eventHandlers={{
                click: () => onSelect(d),
              }}
            >
              <Popup className="custom-leaflet-popup">
                <div className="p-2 space-y-2 text-slate-950 max-w-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm font-bold">{d.name}</strong>
                    <span className="text-xs font-mono bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded font-bold">
                      {d.overallScore}/100
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{d.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500">
                      Crowd: {crowdService.density(d)}%
                    </span>
                    <Button asChild size="sm" className="h-7 text-xs bg-slate-900 text-white">
                      <Link to="/destinations/$id" params={{ id: d.id }}>
                        Inspect
                      </Link>
                    </Button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
