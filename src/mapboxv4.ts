"use client";
import React, { useState } from "react";
import { geoPath, geoMercator } from "d3-geo";
import geoData from "src/data/ITL1_forecast.geojson"; // ✅ put your GeoJSON in /data

interface TooltipState {
  x: number;
  y: number;
  region: string;
  gva: string;
}

const SvgUKMap: React.FC = () => {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  // Projection tuned for the UK
  const projection = geoMercator()
    .center([-2, 54]) // long, lat
    .scale(2500)
    .translate([400, 600]); // fit inside 800x800 viewBox

  const path = geoPath(projection);

  return (
    <div className="relative w-full h-[600px] flex justify-center">
      <svg viewBox="0 0 800 800" className="w-full h-full">
        {geoData.features.map((feature: any, i: number) => {
          const props = feature.properties;
          const region = props.ITL125NM || "Unknown Region";
          const gvaRaw = props.chained_gva_mn_gbp;
          const gva = gvaRaw
            ? Number(gvaRaw).toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })
            : "Not available";

          return (
            <path
              key={i}
              d={path(feature)!}
              fill="#3b82f6"
              stroke="#1e3a8a"
              strokeWidth={1}
              style={{
                filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.4))",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                setTooltip({
                  x: e.clientX,
                  y: e.clientY,
                  region,
                  gva,
                })
              }
              onMouseMove={(e) =>
                setTooltip((prev) =>
                  prev ? { ...prev, x: e.clientX, y: e.clientY } : null
                )
              }
              onMouseLeave={() => setTooltip(null)}
            />
          );
        })}
      </svg>

      {tooltip && (
        <div
          className="absolute px-4 py-2 rounded-xl shadow-lg backdrop-blur-md bg-white/20 border border-white/30 text-white text-sm pointer-events-none"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: "translate(-50%, -120%)",
          }}
        >
          <p className="font-semibold">{tooltip.region}</p>
          <p className="opacity-80">GVA (chained, £m): {tooltip.gva}</p>
        </div>
      )}
    </div>
  );
};

export default SvgUKMap;
