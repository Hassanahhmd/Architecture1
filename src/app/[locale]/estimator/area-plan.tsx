import { areaRange } from "@/features/estimator/pricing";
import { cn } from "@/lib/cn";

/** Partitions drawn only once the place is large enough to hold them. */
const PARTITIONS = [
  { from: 0, path: "M0 62H42M58 62H100M62 62V100" },
  { from: 110, path: "M38 0V22M38 38V62" },
  { from: 200, path: "M38 30H0M62 82H84" },
  { from: 320, path: "M70 0V24M70 40V62" },
  { from: 450, path: "M28 62V78M28 92V100" },
];

/** A small sketch that grows with the chosen area. It shows proportion only: the largest area fills the sheet. */
export function AreaPlan({ area, label }: { area: number; label: string }) {
  const scale = Math.sqrt(area / areaRange.max);
  return (
    <div aria-hidden className="blueprint mt-4 flex h-44 items-end justify-between gap-4 overflow-hidden rounded-sm bg-navy-dark p-4 text-paper">
      <svg viewBox="-2 -2 154 104" className="h-full" fill="none" stroke="currentColor">
        <g
          className="transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translate(0px, ${100 - 100 * scale}px) scale(${1.5 * scale}, ${scale})` }}
        >
          <path d="M0 0H100V100H58M42 100H0Z" strokeWidth={3} vectorEffect="non-scaling-stroke" />
          <path d="M42 100A16 16 0 0 1 58 84V100" strokeWidth={1} vectorEffect="non-scaling-stroke" className="text-orange" stroke="currentColor" />
          {PARTITIONS.map(({ from, path }) => (
            <path
              key={path}
              d={path}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className={cn("transition-opacity duration-300 motion-reduce:transition-none", area < from && "opacity-0")}
            />
          ))}
        </g>
      </svg>
      <span className="shrink-0 text-[length:var(--text-step-2)] font-semibold tabular-nums">{label}</span>
    </div>
  );
}
