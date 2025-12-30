// src/components/MapboxMap.tsx
import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { applyOverrides } from "@/data/overrides";

interface MapboxMapProps {
  id?: string;
  className?: string;
  interactive?: boolean;
  onMapLoad?: (map: mapboxgl.Map) => void;
  enable3D?: boolean;
  bigCursor?: boolean;
  bigCursorLabel?: string;
  fitPadding?: number | { top: number; bottom: number; left: number; right: number };
  fitMaxZoom?: number;
}

mapboxgl.accessToken = "X - removed"; // replace with real token

const MapboxMap: React.FC<MapboxMapProps> = ({
  id = "riq-map",
  className = "",
  interactive = false,
  onMapLoad,
  enable3D = true,
  bigCursor = false,
  bigCursorLabel,
  fitPadding,
  fitMaxZoom,
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    region: string;
    gva: string;
    employment?: string;
  } | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {},
        layers: [
          {
            id: "background",
            type: "background",
            paint: { "background-color": "transparent" },
          },
        ],
      },
      center: [-2, 54.5],
      zoom: 5.2,
      pitch: enable3D ? 35 : 0,
      bearing: enable3D ? -10 : 0,
      interactive: false,
      attributionControl: false,
    });

    map.current.on("load", () => {
      if (onMapLoad) onMapLoad(map.current!);

      fetch("/ITL1_forecast.geojson")
        .then((r) => r.json())
        .then((raw) => {
          const data = applyOverrides(raw);

          map.current!.addSource("uk-regions", {
            type: "geojson",
            data,
            generateId: true,
          });

          const colorByGVA: any = [
            "case",
            ["boolean", ["feature-state", "hover"], false],
            "#5b63e8",
            [
              "interpolate",
              ["linear"],
              ["to-number", ["get", "GVA"]],
              0, "#b8c5fc",
              100000, "#98a8fa",
              200000, "#7884f3",
              300000, "#5b63e8",
              450000, "#4a42db",
              600000, "#362e9f",
            ],
          ];

          if (enable3D) {
            map.current!.addLayer({
              id: "uk-regions-extrusion",
              type: "fill-extrusion",
              source: "uk-regions",
              paint: {
                "fill-extrusion-color": colorByGVA,
                "fill-extrusion-height": [
                  "interpolate",
                  ["linear"],
                  ["to-number", ["get", "GVA"]],
                  0, 2000,
                  100000, 5000,
                  200000, 8000,
                  400000, 12000,
                  600000, 15000,
                ],
                "fill-extrusion-base": 0,
                "fill-extrusion-opacity": 0.9,
              },
            });
          } else {
            map.current!.addLayer({
              id: "uk-regions-fill",
              type: "fill",
              source: "uk-regions",
              paint: {
                "fill-color": colorByGVA,
                "fill-opacity": [
                  "case",
                  ["boolean", ["feature-state", "hover"], false],
                  0.95,
                  0.85,
                ],
              },
            });
          }

          map.current!.addLayer({
            id: "uk-regions-outline",
            type: "line",
            source: "uk-regions",
            paint: {
              "line-color": "#1a1847",
              "line-width": 1.2,
              "line-opacity": 0.8,
            },
          });

          const bounds = new mapboxgl.LngLatBounds();
          data.features.forEach((feature: any) => {
            if (feature.geometry.type === "Polygon") {
              feature.geometry.coordinates[0].forEach((coord: number[]) =>
                bounds.extend(coord as [number, number])
              );
            } else if (feature.geometry.type === "MultiPolygon") {
              feature.geometry.coordinates.forEach((polygon: any) =>
                polygon[0].forEach((coord: number[]) =>
                  bounds.extend(coord as [number, number])
                )
              );
            }
          });
          map.current!.fitBounds(bounds, {
            padding:
              fitPadding ??
              ({ top: 80, bottom: 80, left: 80, right: 80 } as const),
            maxZoom: fitMaxZoom ?? (enable3D ? 5.5 : 5.8),
          });

          let hoveredFeatureId: string | number | undefined = null;
          const hoverLayer = enable3D ? "uk-regions-extrusion" : "uk-regions-fill";

          map.current!.on("mousemove", hoverLayer, (e: any) => {
            map.current!.getCanvas().style.cursor = bigCursor ? "none" : "pointer";
            if (!e.features?.length) return;

            if (hoveredFeatureId !== null) {
              map.current!.setFeatureState(
                { source: "uk-regions", id: hoveredFeatureId },
                { hover: false }
              );
            }

            const feature = e.features[0];
            hoveredFeatureId = feature.id;

            if (hoveredFeatureId !== undefined) {
              map.current!.setFeatureState(
                { source: "uk-regions", id: hoveredFeatureId },
                { hover: true }
              );
            }

            const p = feature.properties || {};
            const region = p.RegionName || "Unknown Region";
            const gvaRaw = p.GVA || p.chained_gva_mn_gbp || p.nominal_gva_mn_gbp;
            const gva = gvaRaw
              ? `£${(Number(gvaRaw) / 1000).toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}bn`
              : "Data not available";

            setTooltip({
              x: e.point.x,
              y: e.point.y,
              region,
              gva,
              employment: p.Employment,
            });
          });

          map.current!.on("mouseleave", hoverLayer, () => {
            map.current!.getCanvas().style.cursor = bigCursor ? "none" : "";
            if (hoveredFeatureId !== null) {
              map.current!.setFeatureState(
                { source: "uk-regions", id: hoveredFeatureId },
                { hover: false }
              );
              hoveredFeatureId = null;
            }
            setTooltip(null);
          });
        })
        .catch((err) => console.error("Error loading GeoJSON:", err));
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [interactive, onMapLoad, enable3D, bigCursor, fitPadding, fitMaxZoom]);

  return (
    <>
      <div
        ref={mapContainer}
        id={id}
        data-big-cursor={bigCursor ? "true" : undefined}
        data-big-cursor-label={bigCursorLabel}
        className={`w-full h-full ${className}`}
        style={{ background: "transparent" }}
      />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .mapboxgl-ctrl-logo,
            .mapboxgl-ctrl-attrib,
            .mapboxgl-ctrl { display: none !important; }
            .mapboxgl-canvas { outline: none !important; border-radius: 0 !important; }
            .mapboxgl-map { font-family: inherit !important; background: transparent !important; }
            #${id} { background: transparent !important; }
          `,
        }}
      />

      {tooltip && (
        <div
          className="fixed px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md bg-white/95 dark:bg-gray-900/95 border border-gray-200/50 dark:border-gray-700/50 pointer-events-none z-50"
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: "translate(-50%, -120%)",
          }}
        >
          <p className="font-semibold text-sm text-gray-900 dark:text-white">
            {tooltip.region}
          </p>
          <div className="mt-1 space-y-0.5">
            <p className="text-xs text-gray-600 dark:text-gray-300">
              GVA (2024):{" "}
              <span className="font-medium text-gray-900 dark:text-white">
                {tooltip.gva}
              </span>
            </p>
            {tooltip.employment && (
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Employment:{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  {tooltip.employment}
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MapboxMap;