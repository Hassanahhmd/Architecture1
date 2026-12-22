import { describe, expect, it } from "vitest";
import { computeEstimate, computeTimeline, clampArea, formatRange } from "./logic";
import { breakdown, defaultSelection, milestones, tiers } from "./pricing";

describe("estimator", () => {
  it("returns the low and high ends of the package range", () => {
    const { total, ratePerM2 } = computeEstimate({ ...defaultSelection, tier: "bespoke" });
    expect(total).toEqual({ min: 2_990_000, max: 3_950_000 });
    expect(ratePerM2).toEqual({ min: 18_688, max: 24_688 });
  });

  it("opens on the Essential package so the first total is not the top of the range", () => {
    expect(defaultSelection.tier).toBe("essential");
    expect(computeEstimate(defaultSelection).total).toEqual({ min: 990_000, max: 1_550_000 });
  });

  it("leaves no budget between two packages", () => {
    const { essential, signature, bespoke } = tiers;
    expect(signature.min).toBe(essential.max);
    expect(bespoke.min).toBe(signature.max);
    expect(essential.min).toBeLessThan(essential.max);
    expect(bespoke.min).toBeLessThan(bespoke.max);
  });

  it("applies the unit multiplier before per-m2 add-ons", () => {
    const { total } = computeEstimate({ ...defaultSelection, tier: "bespoke", unit: "villa", gypsum: true, door: false });
    expect(total.min).toBe((20_700 + 550) * 160);
  });

  it("adds flat add-ons after the variable part", () => {
    const withDoor = computeEstimate({ ...defaultSelection, door: true });
    const withoutDoor = computeEstimate({ ...defaultSelection, door: false });
    expect(withDoor.total.min - withoutDoor.total.min).toBe(22_000);
    expect(withDoor.total.max - withoutDoor.total.max).toBe(22_000);
  });

  it("spans the timeline from the low end to the high end of the package", () => {
    expect(computeEstimate({ ...defaultSelection, tier: "signature" }).timeline).toEqual({ min: 9, max: 15 });
    expect(computeEstimate({ ...defaultSelection, tier: "bespoke" }).timeline).toEqual({ min: 15, max: 18 });
  });

  it("splits the budget and the payments into 100%", () => {
    expect(breakdown.materials + breakdown.labor + breakdown.supervision).toBeCloseTo(1);
    expect(milestones.reduce<number>((sum, percent) => sum + percent, 0)).toBe(100);
  });

  it("computes the timeline from area and tier", () => {
    expect(computeTimeline(160, 6)).toEqual({ min: 15, max: 18 });
    expect(computeTimeline(90, 0)).toEqual({ min: 8, max: 11 });
  });

  it("clamps the area to the slider range", () => {
    expect(clampArea(10)).toBe(50);
    expect(clampArea(1000)).toBe(600);
    expect(clampArea(163)).toBe(165);
  });

  it("keeps the low end first in Arabic text", () => {
    expect(formatRange({ min: 5500, max: 7000 }, "en")).toBe("5,500 – 7,000");
    expect(formatRange({ min: 5500, max: 7000 }, "ar")).toBe("\u20665,500 – 7,000\u2069");
  });
});
