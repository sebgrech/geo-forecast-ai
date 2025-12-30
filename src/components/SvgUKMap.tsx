"use client";
import React, { useEffect, useMemo, useState } from "react";

type GeoJSON = {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    properties: Record<string, any>;
    geometry: {
      type: "Polygon" | "MultiPolygon";
      coordinates: number[][][] | number[][][][];
    };
  }>;
};

interface Tooltip {
  x: number;
  y: number;
  region: string;
  gva: string;
}

// -------------------- helpers --------------------
function computeBounds(data: GeoJSON) {
  let minLng = Infinity,
    maxLng = -Infinity,
    minLat = Infinity,
    maxLat = -Infinity;

  const scan = (coords: any) => {
    if (Array.isArray(coords[0])) {
      coords.forEach(scan);
    } else if (typeof coords[0] === "number") {
      const [lng, lat] = coords as [number, number];
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }
  };

  data.features.forEach((f) => scan(f.geometry.coordinates));
  return { minLng, maxLng, minLat, maxLat };
}

function makeProject(
  width: number,
  height: number,
  pad: number,
  b: { minLng: number; maxLng: number; minLat: number; maxLat: number }
) {
  const W = width - 2 * pad;
  const H = height - 2 * pad;
  const lngSpan = b.maxLng - b.minLng || 1;
  const latSpan = b.maxLat - b.minLat || 1;

  return (lng: number, lat: number) => {
    const x = pad + ((lng - b.minLng) / lngSpan) * W;
    const y = pad + ((b.maxLat - lat) / latSpan) * H; // flip Y
    return [x, y] as [number, number];
  };
}

function ringsToPath(
  rings: number[][][],
  project: (lng: number, lat: number) => [number, number]
) {
  return rings
    .map((ring) => {
      const [x0, y0] = project(ring[0][0], ring[0][1]);
      const parts = [`M${x0},${y0}`];
      for (let i = 1; i < ring.length; i++) {
        const [x, y] = project(ring[i][0], ring[i][1]);
        parts.push(`L${x},${y}`);
      }
      parts.push("Z");
      return parts.join(" ");
    })
    .join(" ");
}

function geometryToPath(
  geom: GeoJSON["features"][number]["geometry"],
  project: (lng: number, lat: number) => [number, number]
) {
  if (geom.type === "Polygon") {
    return ringsToPath(geom.coordinates as number[][][], project);
  }
  return (geom.coordinates as number[][][][])
    .map((poly) => ringsToPath(poly, project))
    .join(" ");
}

// Simple choropleth scale
function gvaColor(gva: number | null | undefined, min: number, max: number) {
  if (gva == null || isNaN(gva)) return "#94a3b8"; // gray fallback
  const t = Math.max(0, Math.min(1, (gva - min) / Math.max(1, max - min)));
  if (t < 0.25) return "#c7d2fe"; // indigo-200
  if (t < 0.5) return "#60a5fa";  // blue-400
  if (t < 0.75) return "#3b82f6"; // blue-500
  return "#2563eb";               // blue-600
}

// -------------------- component --------------------
const SvgUKMap: React.FC = () => {
  const [data, setData] = useState<GeoJSON | null>(null);
  const [tt, setTT] = useState<Tooltip | null>(null);

  useEffect(() => {
    fetch("/ITL1_forecast_wgs84.geojson")
      .then((r) => r.json())
      .then((gj: GeoJSON) => {
        if (!gj?.features?.length) throw new Error("Invalid GeoJSON");
        setData(gj);
      })
      .catch((e) => console.error("GeoJSON load error", e));
  }, []);

  if (!data) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center text-white">
        Loading UK map…
      </div>
    );
  }

  const width = 800;
  const height = 600;
  const pad = 20;

  const bounds = useMemo(() => computeBounds(data), [data]);
  const project = useMemo(
    () => makeProject(width, height, pad, bounds),
    [bounds]
  );

  // min/max GVA
  const [minG, maxG] = useMemo(() => {
    let min = Infinity,
      max = -Infinity;
    data.features.forEach((f) => {
      const v = Number(f.properties?.chained_gva_mn_gbp);
      if (!isNaN(v)) {
        if (v < min) min = v;
        if (v > max) max = v;
      }
    });
    if (!isFinite(min) || !isFinite(max) || min === max) return [0, 1];
    return [min, max];
  }, [data]);

  return (
    <div className="relative w-full h-[600px] flex justify-center">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
        {data.features.map((f, i) => {
          const d = geometryToPath(f.geometry, project);
          if (!d) return null;

          const name =
            f.properties?.ITL125NM ||
            f.properties?.ITL125CD ||
            `Region ${i}`;
          const gvaVal = Number(f.properties?.chained_gva_mn_gbp);
          const fill = gvaColor(gvaVal, minG, maxG);
          const gvaLabel = isFinite(gvaVal)
            ? gvaVal.toLocaleString(undefined, { maximumFractionDigits: 0 })
            : "Not available";

          return (
            <path
              key={i}
              d={d}
              fill={fill}
              stroke="#0f172a"
              strokeWidth={0.7}
              style={{
                filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.45))",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                setTT({ x: e.clientX, y: e.clientY, region: name, gva: gvaLabel })
              }
              onMouseMove={(e) =>
                setTT((prev) =>
                  prev ? { ...prev, x: e.clientX, y: e.clientY } : null
                )
              }
              onMouseLeave={() => setTT(null)}
            />
          );
        })}
      </svg>

      {tt && (
        <div
          className="absolute px-3 py-2 rounded-xl shadow-lg backdrop-blur-md bg-white/20 border border-white/30 text-white text-xs pointer-events-none"
          style={{
            left: tt.x,
            top: tt.y,
            transform: "translate(-50%, -120%)",
          }}
        >
          <div className="font-semibold">{tt.region}</div>
          <div className="opacity-90">GVA (chained, £m): {tt.gva}</div>
        </div>
      )}
    </div>
  );
};

export default SvgUKMap;
