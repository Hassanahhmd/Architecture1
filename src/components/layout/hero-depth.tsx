"use client";

import { useEffect } from "react";

/** Lets the layers of the hero lean a few pixels with a mouse, so the word sits visibly behind the portrait. */
export function HeroDepth({ stageId }: { stageId: string }) {
  useEffect(() => {
    const stage = document.getElementById(stageId);
    if (!stage || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty("--lean-x", (event.clientX / innerWidth - 0.5).toFixed(3));
        stage.style.setProperty("--lean-y", (event.clientY / innerHeight - 0.5).toFixed(3));
      });
    };
    const section = stage.closest("section") ?? stage;
    section.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
    };
  }, [stageId]);
  return null;
}
