"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

type Props = {
  before: string;
  after: string;
  width: number;
  height: number;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  sliderLabel: string;
};

/** Two photos stacked; a range input (keyboard, mouse and touch) moves the split. The position is written to a CSS
 *  variable through a ref, so dragging never re-renders React. Laid out left-to-right in both languages: before on the left. */
export function CompareSlider({ before, after, width, height, beforeLabel, afterLabel, alt, sliderLabel }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const move = (value: string) => frame.current?.style.setProperty("--split", `${value}%`);

  return (
    <div
      ref={frame}
      dir="ltr"
      className="group relative overflow-hidden rounded-lg border border-hairline bg-sand shadow-[0_24px_60px_-30px_rgb(52_61_46/0.55)] select-none [--split:50%]"
    >
      <Image src={after} alt={`${alt} — ${afterLabel}`} width={width} height={height} sizes="(min-width: 1152px) 1152px, 100vw" className="block h-auto w-full" />
      <div className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--split))_0_0)]">
        <Image src={before} alt={`${alt} — ${beforeLabel}`} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
      </div>

      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-olive-dark/85 px-3 py-1 text-[0.78rem] font-medium text-paper backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-orange px-3 py-1 text-[0.78rem] font-medium text-olive-dark">
        {afterLabel}
      </span>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[var(--split)] w-0.5 -translate-x-1/2 bg-paper shadow-[0_0_0_1px_rgb(0_0_0/0.15)]">
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-paper bg-orange text-olive-dark shadow-lg transition-transform duration-200 group-hover:scale-110 group-has-[:focus-visible]:ring-4 group-has-[:focus-visible]:ring-paper/70">
          <ChevronsLeftRight size={22} />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        defaultValue={50}
        aria-label={sliderLabel}
        onInput={(event) => move(event.currentTarget.value)}
        className="absolute inset-0 size-full cursor-ew-resize appearance-none opacity-0"
      />
    </div>
  );
}
