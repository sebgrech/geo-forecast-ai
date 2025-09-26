
// MAPBOX

import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

interface MapboxMapProps {
  id?: string;
  className?: string;
  interactive?: boolean;
  onMapLoad?: (map: mapboxgl.Map) => void;
  enable3D?: boolean;
}

// Replace with your Mapbox token
mapboxgl.accessToken = "pk.eyJ1IjoiYXprYWJhciIsImEiOiJjbWVyNGowbHowMmNlMnJzYTcxcWZid2U3In0.OdRWeGaLdRMxp_c5e4frJQ";

const MapboxMap: React.FC<MapboxMapProps> = ({
  id = "riq-map",
  className = "",
  interactive = false,
  onMapLoad,
  enable3D = true,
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

    // Initialize map with a minimal style and 3D capabilities
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {},
        layers: [
          {
            id: "background",
            type: "background",
            paint: {
              "background-color": "transparent"
            }
          }
        ]
      },
      center: [-2, 54.5],
      zoom: 5.2,
      pitch: enable3D ? 35 : 0, // Add pitch for 3D effect
      bearing: enable3D ? -10 : 0, // Slight rotation for better 3D view
      interactive: false,
      attributionControl: false,
      dragPan: false,
      scrollZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      touchRotate: false,
      keyboard: false,
      dragRotate: false,
      pitchWithRotate: false,
    });

    map.current.on("load", () => {
      if (onMapLoad) onMapLoad(map.current!);

      // Load the GeoJSON data
      fetch("/ITL1_forecast.geojson")
        .then(response => response.json())
        .then(data => {
          // Add GeoJSON source
          map.current!.addSource("uk-regions", {
            type: "geojson",
            data: data,
            generateId: true
          });

          // Layer 1: Deep shadow for 3D depth
          if (enable3D) {
            map.current!.addLayer({
              id: "uk-regions-shadow-deep",
              type: "fill",
              source: "uk-regions",
              paint: {
                "fill-color": "#000000",
                "fill-opacity": 0.3,
                "fill-translate": [6, 6],
                "fill-translate-anchor": "map"
              }
            });

            // Layer 2: Mid shadow
            map.current!.addLayer({
              id: "uk-regions-shadow-mid",
              type: "fill",
              source: "uk-regions",
              paint: {
                "fill-color": "#1e1b4b",
                "fill-opacity": 0.2,
                "fill-translate": [3, 3],
                "fill-translate-anchor": "map"
              }
            });
          }

          // Layer 3: Main fill with extrusion effect
          if (enable3D) {
            map.current!.addLayer({
              id: "uk-regions-extrusion",
              type: "fill-extrusion",
              source: "uk-regions",
              paint: {
                "fill-extrusion-color": [
                  "case",
                  ["boolean", ["feature-state", "hover"], false],
                  "#818cf8",
                  [
                    "interpolate",
                    ["linear"],
                    ["get", "chained_gva_mn_gbp"],
                    0, "#e0e7ff",
                    10000, "#c7d2fe",
                    50000, "#a5b4fc",
                    100000, "#818cf8",
                    200000, "#6366f1",
                    300000, "#4f46e5"
                  ]
                ],
                "fill-extrusion-height": [
                  "case",
                  ["boolean", ["feature-state", "hover"], false],
                  15000,
                  [
                    "interpolate",
                    ["linear"],
                    ["get", "chained_gva_mn_gbp"],
                    0, 2000,
                    50000, 5000,
                    100000, 8000,
                    200000, 10000,
                    300000, 12000
                  ]
                ],
                "fill-extrusion-base": 0,
                "fill-extrusion-opacity": 0.9
              }
            });
          } else {
            // Fallback to regular fill if 3D is disabled
            map.current!.addLayer({
              id: "uk-regions-fill",
              type: "fill",
              source: "uk-regions",
              paint: {
                "fill-color": [
                  "case",
                  ["boolean", ["feature-state", "hover"], false],
                  "#818cf8",
                  [
                    "interpolate",
                    ["linear"],
                    ["get", "chained_gva_mn_gbp"],
                    0, "#e0e7ff",
                    10000, "#c7d2fe",
                    50000, "#a5b4fc",
                    100000, "#818cf8",
                    200000, "#6366f1",
                    300000, "#4f46e5"
                  ]
                ],
                "fill-opacity": [
                  "case",
                  ["boolean", ["feature-state", "hover"], false],
                  0.95,
                  0.85
                ]
              }
            });
          }

          // Layer 4: Highlight edge for depth
          map.current!.addLayer({
            id: "uk-regions-highlight",
            type: "line",
            source: "uk-regions",
            paint: {
              "line-color": "#ffffff",
              "line-width": [
                "case",
                ["boolean", ["feature-state", "hover"], false],
                1.5,
                0.5
              ],
              "line-opacity": 0.4,
              "line-blur": 0.5
            }
          });

          // Layer 5: Strong outline
          map.current!.addLayer({
            id: "uk-regions-outline",
            type: "line",
            source: "uk-regions",
            paint: {
              "line-color": [
                "case",
                ["boolean", ["feature-state", "hover"], false],
                "#4338ca",
                "#312e81"
              ],
              "line-width": [
                "case",
                ["boolean", ["feature-state", "hover"], false],
                2.5,
                1.5
              ],
              "line-opacity": 0.8
            }
          });

          // Fit map to UK bounds
          const bounds = new mapboxgl.LngLatBounds();
          data.features.forEach((feature: any) => {
            if (feature.geometry.type === "Polygon") {
              feature.geometry.coordinates[0].forEach((coord: number[]) => {
                bounds.extend(coord as [number, number]);
              });
            } else if (feature.geometry.type === "MultiPolygon") {
              feature.geometry.coordinates.forEach((polygon: any) => {
                polygon[0].forEach((coord: number[]) => {
                  bounds.extend(coord as [number, number]);
                });
              });
            }
          });
          
          map.current!.fitBounds(bounds, {
            padding: { top: 80, bottom: 80, left: 80, right: 80 },
            maxZoom: enable3D ? 5.5 : 5.8
          });

          // Variables to track hover state
          let hoveredFeatureId: string | number | undefined = null;

          // Determine which layer to listen to based on 3D mode
          const hoverLayer = enable3D ? "uk-regions-extrusion" : "uk-regions-fill";

          // Mouse move handler
          map.current!.on("mousemove", hoverLayer, (e: any) => {
            map.current!.getCanvas().style.cursor = "pointer";

            if (e.features && e.features.length > 0) {
              // Remove previous hover state
              if (hoveredFeatureId !== null) {
                map.current!.setFeatureState(
                  { source: "uk-regions", id: hoveredFeatureId },
                  { hover: false }
                );
              }

              const feature = e.features[0];
              hoveredFeatureId = feature.id;

              // Set hover state on new feature
              if (hoveredFeatureId !== undefined) {
                map.current!.setFeatureState(
                  { source: "uk-regions", id: hoveredFeatureId },
                  { hover: true }
                );
              }

              const props = feature.properties;
              const region = props.ITL125NM || props.ITL121NM || "Unknown Region";
              const gvaRaw = props.chained_gva_mn_gbp || props.gva || props.GVA;
              const gva = gvaRaw
                ? `£${Number(gvaRaw).toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}m`
                : "Data not available";
              
              const employment = props.employment_rate 
                ? `${props.employment_rate}%`
                : props.employment
                ? `${props.employment}%`
                : undefined;

              setTooltip({
                x: e.point.x,
                y: e.point.y,
                region,
                gva,
                employment
              });
            }
          });

          // Mouse leave handler
          map.current!.on("mouseleave", hoverLayer, () => {
            map.current!.getCanvas().style.cursor = "";
            
            // Remove hover state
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
        .catch(error => {
          console.error("Error loading GeoJSON:", error);
        });
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [interactive, onMapLoad, enable3D]);

  return (
    <>
      {/* Map container - no wrapper, just the map */}
      <div 
        ref={mapContainer} 
        id={id} 
        className={`w-full h-full ${className}`}
        style={{ 
          background: 'transparent',
        }}
      />

      {/* Hide Mapbox controls */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .mapboxgl-ctrl-logo,
          .mapboxgl-ctrl-attrib,
          .mapboxgl-ctrl {
            display: none !important;
          }
          .mapboxgl-canvas {
            outline: none !important;
            border-radius: 0 !important;
          }
          .mapboxgl-map {
            font-family: inherit !important;
            background: transparent !important;
          }
          #${id} {
            background: transparent !important;
          }
        `
      }} />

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
              GVA (chained): <span className="font-medium text-gray-900 dark:text-white">{tooltip.gva}</span>
            </p>
            {tooltip.employment && (
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Employment: <span className="font-medium text-gray-900 dark:text-white">{tooltip.employment}</span>
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MapboxMap;