"use client";

import { useLayoutEffect, useRef } from "react";
import { formatRange } from "@/features/estimator/logic";
import type { Locale } from "@/i18n/routing";

type Range = { min: number; max: number };

const COUNT_MS = 480;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

/** A price range that counts to its new value. React renders the real one; the painted text catches up with it,
 *  written straight to the page so a drag of the slider does not render the whole calculator every frame. */
export function CountingRange({ range: { min, max }, step, locale }: { range: Range; step: number; locale: Locale }) {
  const node = useRef<HTMLSpanElement>(null);
  const shown = useRef<Range>({ min, max });

  useLayoutEffect(() => {
    const element = node.current;
    const from = shown.current;
    if (!element || (from.min === min && from.max === max)) return;
    const paint = (range: Range) => {
      shown.current = range;
      element.firstChild!.nodeValue = formatRange(range, locale);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return paint({ min, max });

    const between = (a: number, b: number, share: number) => Math.round((a + (b - a) * share) / step) * step;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      const share = easeOut(progress);
      paint(progress === 1 ? { min, max } : { min: between(from.min, min, share), max: between(from.max, max, share) });
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [min, max, step, locale]);

  return (
    <span ref={node} dir="ltr" className="tabular-nums">
      {formatRange({ min, max }, locale)}
    </span>
  );
}
