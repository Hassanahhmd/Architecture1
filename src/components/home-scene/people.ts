import { frame } from "./cars";

/** Each strip holds 16 steps of one walking cycle. `stride` is how far that cycle carries the figure, in metres. */
export const steps = 16;
export const cell = { width: 108, height: 112, metres: 2.028, feet: 0.9615 };
const strides = { "man-suit": 1.153, "woman-abaya": 0.997, "man-thobe": 1.019, "woman-coat": 1.075, "man-phone": 1.153 };

/** They walk between two pillars and turn round behind them. `scale` is frame pixels per metre at that depth. */
export type Walker = { who: keyof typeof strides; from: number; to: number; feet: number; scale: number; speed: number; offset: number };

const forecourt = { feet: 514, scale: 21.5 };
const gallery = { feet: 311, scale: 20 };

export const walkers: Walker[] = [
  { who: "man-suit", from: 316, to: 772, ...forecourt, speed: 24, offset: 0.12 },
  { who: "man-thobe", from: 772, to: 1220, ...forecourt, feet: 512, speed: 18, offset: 0.1 },
  { who: "woman-abaya", from: 772, to: 1220, ...forecourt, speed: 18, offset: 0.125 },
  { who: "woman-coat", from: 914, to: 1371, ...forecourt, feet: 513, speed: 21, offset: 0.62 },
  { who: "man-phone", from: 1221, to: 1522, ...forecourt, speed: 20, offset: 0.2 },
];

/** Visitors inside the showroom, seen through the first-floor glass. */
export const visitors: Walker[] = [
  { who: "woman-coat", from: 1070, to: 1222, ...gallery, speed: 10, offset: 0.2 },
  { who: "man-suit", from: 1070, to: 1222, ...gallery, speed: 12, offset: 0.68 },
];

export function walkerStyle({ who, from, to, feet, scale, speed, offset }: Walker): React.CSSProperties {
  const height = cell.metres * scale;
  const width = (height * cell.width) / cell.height;
  const seconds = (2 * (to - from)) / speed;
  // where they are when the page opens; with reduced motion they simply stay there
  const rest = offset < 0.5 ? from + (to - from) * offset * 2 : to - (to - from) * (offset * 2 - 1);
  const x = (centre: number) => `${(((centre - width / 2) / frame.width) * 100).toFixed(3)}cqw`;
  return {
    top: `${((feet - height * cell.feet) / frame.height) * 100}%`,
    width: `${(width / frame.width) * 100}%`,
    aspectRatio: `${cell.width} / ${cell.height}`,
    "--from": x(from),
    "--to": x(to),
    "--rest": x(rest),
    "--time": `${seconds.toFixed(2)}s`,
    "--delay": `${(-offset * seconds).toFixed(2)}s`,
    "--step": `${((strides[who] * scale) / speed).toFixed(3)}s`,
  } as React.CSSProperties;
}
