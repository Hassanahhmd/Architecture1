/** Cars cut out of the render. x, y, w, h are pixels in the 2000x800 frame; `start` is where each one is
 *  when the page opens. Lanes keep the height they had in the render, so the perspective stays right. */
type Car = { file: string; y: number; w: number; h: number; start: number; seconds: number };

export const frame = { width: 2000, height: 800 };
/** Distance a car covers in one loop: 170% of the frame plus its own length (see the keyframes). */
const run = frame.width * 1.7;

/** One lane, one speed: they must never catch each other. Far road, driving left. */
export const farCars: Car[] = [
  { file: "suv-far", y: 518, w: 259, h: 60, start: 430, seconds: 42 },
  { file: "sedan-far", y: 527, w: 276, h: 52, start: 1010, seconds: 42 },
  { file: "hatch-far", y: 527, w: 254, h: 51, start: 2300, seconds: 42 },
];

/** Near road, driving right, one car per lane, ordered back to front. */
export const nearCars: Car[] = [
  { file: "suv-near", y: 568, w: 355, h: 80, start: 1560, seconds: 38 },
  { file: "sedan-mid", y: 595, w: 390, h: 77, start: 860, seconds: 34 },
  { file: "suv-mid", y: 602, w: 377, h: 99, start: 180, seconds: 30 },
  { file: "sedan-front", y: 638, w: 451, h: 79, start: 1290, seconds: 26 },
];

export function carStyle(car: Car, direction: "left" | "right"): React.CSSProperties {
  const travelled = direction === "right" ? car.start + car.w : run - car.start;
  const delay = -(travelled / (run + car.w)) * car.seconds;
  return {
    top: `${(car.y / frame.height) * 100}%`,
    width: `${(car.w / frame.width) * 100}%`,
    "--time": `${car.seconds}s`,
    "--delay": `${delay.toFixed(2)}s`,
    "--start": `${(car.start / frame.width) * 100}cqw`,
  } as React.CSSProperties;
}
