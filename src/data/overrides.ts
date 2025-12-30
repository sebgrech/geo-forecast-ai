// src/data/overrides.ts
// Hardcoded overrides for GVA (2024), rounded in billions at tooltip render.

export type RegionOverride = {
  GVA?: number;          // stored in millions GBP
  Employment?: number;   // optional
};

export type OverrideMap = Record<string, RegionOverride>;

// Hardcoded GVA values (2024), in millions
// (values provided were in millions, so we keep them raw here)
export const overrides: OverrideMap = {
  UKI: { GVA: 584924 }, // London ~ £585bn
  UKJ: { GVA: 351051 }, // South East ~ £351bn
  UKD: { GVA: 240000 }, // North West ~ £240bn
  UKH: { GVA: 199064 }, // East of England ~ £199bn
  UKG: { GVA: 168860 }, // West Midlands ~ £169bn
  UKE: { GVA: 159285 }, // Yorkshire & Humber ~ £159bn
  UKF: { GVA: 136427 }, // East Midlands ~ £136bn
  UKC: { GVA: 67387 },  // North East ~ £67bn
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

    // 1) Normalize GVA (millions GBP)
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

    // 2) Normalize Employment
    const fallbackEmp = p.employment_rate ?? p.employment ?? p.Employment ?? null;
    const overrideEmp =
      code && overrides[code] && overrides[code].Employment !== undefined
        ? overrides[code].Employment
        : undefined;

    p.Employment = overrideEmp !== undefined ? overrideEmp : fallbackEmp;

    // 3) Normalize Region name
    p.RegionName =
      p.ITL125NM ?? p.ITL121NM ?? p.name ?? p.Region ?? p.region ?? "Unknown Region";

    f.properties = p;
  });

  return fc;
}
