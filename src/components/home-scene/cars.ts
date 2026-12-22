/** Every number here is a pixel in the 2000x800 frame of the render. */
export const frame = { width: 2000, height: 800 };

/** Sprites are rendered side-on with the rims left out, so real wheels can turn on top of them.
 *  `wheel` is the tyre width and `wheels` the two hubs, in percent of the sprite; `ground` is where the tyres
 *  touch, as a share of its height. */
type Model = { rim: string; ratio: [number, number]; wheel: number; wheels: [number, number][]; ground: number };

const audi = { rim: "rs5-wheel", ratio: [1520, 305], wheel: 8.14, ground: 0.896 } as const;
const mercedes = { rim: "eqs-wheel", ratio: [1520, 341], wheel: 9.36, ground: 0.908 } as const;
const models = {
  "rs5-blue": { ...audi, ratio: [1520, 305], wheels: [[43.3, 69.34], [77.77, 69.34]] },
  "eqs-white": { ...mercedes, ratio: [1520, 341], wheels: [[42.51, 69.99], [78.96, 69.99]] },
  "hatch-gold": { rim: "rs5-wheel", ratio: [254, 51], wheel: 8.0, wheels: [[59.06, 68.04], [90.12, 68.04]], ground: 0.88 },
  "eqs-black": { ...mercedes, ratio: [1520, 341], wheels: [[21.04, 69.99], [57.49, 69.99]] },
  "rs5-red": { ...audi, ratio: [1520, 305], wheels: [[22.23, 69.34], [56.7, 69.34]] },
  "eqs-green": { ...mercedes, ratio: [1520, 341], wheels: [[21.04, 69.99], [57.49, 69.99]] },
  "rs5-grey": { ...audi, ratio: [1520, 305], wheels: [[22.23, 69.34], [56.7, 69.34]] },
} satisfies Record<string, Model>;

/** `road` is the height its tyres roll at, `w` the sprite width, `start` where it is when the page opens. */
export type Car = { model: keyof typeof models; road: number; w: number; start: number; seconds: number };

/** Distance a car covers in one loop: 170% of the frame plus its own length (see the keyframes). */
const run = frame.width * 1.7;

/** One lane, one speed: they must never catch each other. Far road, driving left. */
export const farCars: Car[] = [
  { model: "rs5-blue", road: 576, w: 258, start: 430, seconds: 42 },
  { model: "eqs-white", road: 577, w: 272, start: 1010, seconds: 42 },
  { model: "hatch-gold", road: 576, w: 254, start: 2300, seconds: 42 },
];

/** Near road, driving right, one car per lane, ordered back to front. */
export const nearCars: Car[] = [
  { model: "eqs-black", road: 639, w: 322, start: 1560, seconds: 38 },
  { model: "rs5-red", road: 662, w: 362, start: 860, seconds: 34 },
  { model: "eqs-green", road: 690, w: 396, start: 180, seconds: 30 },
  { model: "rs5-grey", road: 724, w: 450, start: 1290, seconds: 26 },
];

export const modelOf = (car: Car): Model => models[car.model];

export function carStyle(car: Car, direction: "left" | "right"): React.CSSProperties {
  const { ratio, wheel, ground } = modelOf(car);
  const height = (car.w * ratio[1]) / ratio[0];
  const travelled = direction === "right" ? car.start + car.w : run - car.start;
  const delay = -(travelled / (run + car.w)) * car.seconds;
  // one turn of the wheel covers exactly the length of its tyre, so it never skids
  const turn = (Math.PI * car.w * (wheel / 100)) / ((run + car.w) / car.seconds);
  return {
    top: `${((car.road - height * ground) / frame.height) * 100}%`,
    width: `${(car.w / frame.width) * 100}%`,
    aspectRatio: `${ratio[0]} / ${ratio[1]}`,
    "--time": `${car.seconds}s`,
    "--delay": `${delay.toFixed(2)}s`,
    "--start": `${(car.start / frame.width) * 100}cqw`,
    "--turn": `${turn.toFixed(3)}s`,
    "--wheel": `${wheel}%`,
  } as React.CSSProperties;
}
