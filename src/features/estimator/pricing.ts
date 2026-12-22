/** All prices live here and nowhere else. The original repeated them in three places. */

export const units = {
  apartment: 1.0,
  villa: 1.15,
  office: 1.05,
  retail: 1.2,
} as const;

export type UnitKey = keyof typeof units;

/** Each package is a range per m²; the exact rate is set by a written quotation after a site visit.
 *  Each one starts where the previous ends, so every budget falls in a package. */
export const tiers = {
  essential: { min: 5500, max: 9000 },
  signature: { min: 9000, max: 18000 },
  bespoke: { min: 18000, max: 24000 },
} as const;

/** Weeks a package adds to the base duration, at the low and high end of its range. */
export const tierExtraWeeks = {
  essential: { min: 0, max: 0 },
  signature: { min: 0, max: 3 },
  bespoke: { min: 6, max: 6 },
} as const;

export type TierKey = keyof typeof tiers;

export const addOnsPerM2 = {
  gypsum: 550,
  smart: 750,
  hvac: 450,
} as const;

export type AddOnKey = keyof typeof addOnsPerM2;

export const flatAddOns = { door: 22000 } as const;

export const areaRange = { min: 50, max: 600, step: 5, default: 160 } as const;

export const defaultSelection = {
  unit: "apartment" as UnitKey,
  tier: "essential" as TierKey,
  area: 160,
  gypsum: true,
  door: true,
  smart: false,
  hvac: false,
};

export const breakdown = { materials: 0.6, labor: 0.25, supervision: 0.15 } as const;

export const milestones = [30, 25, 25, 20] as const;
