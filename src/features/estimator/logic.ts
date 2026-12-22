import {
  addOnsPerM2,
  areaRange,
  flatAddOns,
  tierExtraWeeks,
  tiers,
  units,
  type AddOnKey,
  type TierKey,
  type UnitKey,
} from "./pricing";

export type Selection = {
  unit: UnitKey;
  tier: TierKey;
  area: number;
  gypsum: boolean;
  door: boolean;
  smart: boolean;
  hvac: boolean;
};

export type Range = { min: number; max: number };

export type Estimate = {
  total: Range;
  ratePerM2: Range;
  timeline: Range;
};

/** Prices the selection at one end of its package range. */
function totalAtRate(selection: Selection, area: number, tierRate: number) {
  const perM2 = (["gypsum", "smart", "hvac"] as const satisfies readonly AddOnKey[]).filter((key) => selection[key]);
  const addOnRate = perM2.reduce((sum, key) => sum + addOnsPerM2[key], 0);
  const flat = selection.door ? flatAddOns.door : 0;
  return Math.round((tierRate * units[selection.unit] + addOnRate) * area + flat);
}

export function computeEstimate(selection: Selection): Estimate {
  const area = clampArea(selection.area);
  const { min, max } = tiers[selection.tier];
  const extra = tierExtraWeeks[selection.tier];
  const total = { min: totalAtRate(selection, area, min), max: totalAtRate(selection, area, max) };

  return {
    total,
    ratePerM2: { min: Math.round(total.min / area), max: Math.round(total.max / area) },
    timeline: { min: computeTimeline(area, extra.min).min, max: computeTimeline(area, extra.max).max },
  };
}

export function computeTimeline(area: number, extraWeeks: number) {
  const min = Math.max(8, Math.ceil(clampArea(area) / 18) + extraWeeks);
  return { min, max: min + 3 };
}

export function clampArea(area: number) {
  if (Number.isNaN(area)) return areaRange.default;
  return Math.min(areaRange.max, Math.max(areaRange.min, Math.round(area / areaRange.step) * areaRange.step));
}

export function formatEGP(value: number, locale: "ar" | "en") {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-EG", {
    maximumFractionDigits: 0,
  }).format(value);
}

/** "990,000 – 1,230,000". Arabic wraps it in a left-to-right isolate so the low end stays first in any text. */
export function formatRange(range: Range, locale: "ar" | "en") {
  const text = `${formatEGP(range.min, locale)} – ${formatEGP(range.max, locale)}`;
  return locale === "ar" ? `\u2066${text}\u2069` : text;
}
