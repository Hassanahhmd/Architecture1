"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Fades and lifts its children once, when they first enter the viewport.
 *  Only transform and opacity animate; reduced motion is handled in globals.css. */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  // Starts visible so the page is complete without JavaScript. Only content that
  // is still below the fold gets hidden, once the observer can reveal it again.
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    // The observer reports positions itself, so nothing here forces a layout.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        const belowFold = !entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight;
        setHidden(belowFold);
        if (!belowFold) observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none print:translate-y-0 print:opacity-100 print:transition-none",
        hidden ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
