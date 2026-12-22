import { carStyle, modelOf, type Car } from "./cars";
import { cell, steps, walkerStyle, type Walker } from "./people";

const folder = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/hero/scene`;

/* Plain <img>: small cut-outs that CSS animates, next/image would only add weight. */
export function Sprite({ file, width, height, className, style }: { file: string; width: number; height: number; className?: string; style?: React.CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${folder}/${file}.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" className={className} style={style} />;
}

/** A car on turning wheels, with a breath of air slipping over the roof and a leaf lifted behind it. */
export function DrivingCar({ car, direction }: { car: Car; direction: "left" | "right" }) {
  const { rim, ratio, wheels } = modelOf(car);
  return (
    <div className="night-car" data-direction={direction} style={carStyle(car, direction)}>
      <Sprite file={car.model} width={ratio[0]} height={ratio[1]} className="night-body" />
      {wheels.map(([left, top]) => (
        <Sprite key={left} file={rim} width={128} height={128} className="night-wheel" style={{ left: `${left}%`, top: `${top}%` }} />
      ))}
      <i className="night-air" />
      <i className="night-air" />
      <i className="night-leaf" />
    </div>
  );
}

/** Someone strolling back and forth: the box travels while the strip of steps plays inside it. */
export function Stroller({ walker, inside = false }: { walker: Walker; inside?: boolean }) {
  return (
    <div className="night-walker" data-inside={inside || undefined} style={walkerStyle(walker)}>
      <Sprite file={walker.who} width={cell.width * steps} height={cell.height} />
    </div>
  );
}
