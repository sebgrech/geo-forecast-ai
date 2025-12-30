// src/data/overrides.ts
// Minimal, hardcoded overrides by region code (ITL125CD).
// Only set what you need. Everything else falls back to the GeoJSON values.

export type RegionOverride = {
  GVA?: number;          // millions GBP (used for color/extrusion + tooltip)
  Employment?: number;   // optional (% or absolute; you control tooltip render)
};

export type OverrideMap = Record<string, RegionOverride>;

// Example: replace with your real codes/values.
// Leave commented lines as a template.
export const overrides: OverrideMap = {
  // "TLC": { GVA: 150000 }, // East Midlands (example)
  // "TLD": { GVA: 220000 }, // East of England (example)
  // "TLE": { GVA: 310000 }, // London (example)
};

// --- Helper to apply overrides and normalize fields ---
type AnyFeature = {
  type: "Feature";
  properties: Record<string, any>;
  geometry: any;
};

type FeatureCollection = {
  type: "FeatureCollection";
  features: AnyFeature[];
};

export function applyOverrides(fc: FeatureCollection): FeatureCollection {
  fc.features.forEach((f) => {
    const p = f.properties || {};
    const code =
      p.ITL125CD ?? p.ITL121CD ?? p.ITL1CD ?? p.ITL_CD ?? p.code ?? null;

    // 1) Normalize a single GVA field the map can depend on:
    // Priority: override -> existing GVA-like fields
    const fallbackGva =
      p.GVA ??
      p.chained_gva_mn_gbp ??
      p.nominal_gva_mn_gbp ??
      p.gva ??
      p.Gva ??
      p.gva_mn_gbp ??
      null;

    const overrideGva =
      code && overrides[code] && overrides[code].GVA !== undefined
        ? overrides[code].GVA
        : undefined;

    p.GVA = overrideGva !== undefined ? overrideGva : fallbackGva;

    // 2) Normalize Employment (optional; used in tooltip if present)
    const fallbackEmp = p.employment_rate ?? p.employment ?? p.Employment ?? null;
    const overrideEmp =
      code && overrides[code] && overrides[code].Employment !== undefined
        ? overrides[code].Employment
        : undefined;

    p.Employment = overrideEmp !== undefined ? overrideEmp : fallbackEmp;

    // 3) Normalize Region name (for tooltip)
    p.RegionName =
      p.ITL125NM ?? p.ITL121NM ?? p.name ?? p.Region ?? p.region ?? "Unknown Region";

    f.properties = p;
  });

  return fc;
}
