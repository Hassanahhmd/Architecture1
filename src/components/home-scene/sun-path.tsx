"use client";

import { useEffect, useRef } from "react";
import "./sun-path.css";

/** The person by the gate under the name, as shares of the 2000x800 street, and the width of the light on him. */
const ENTRANCE = { x: 0.434, y: 0.655, width: 0.085 };
/** Where the light rests on the portrait, and its width, as shares of the arch. */
const PORTRAIT = { x: 0.5, y: 0.62, width: 0.78 };
/** The entrance is reached when it stands this far down the window. */
const REST_AT = 0.68;
/** The light stays on the entrance for a moment, then the evening comes. */
const REST_MS = 1900;
/** Scrolled back up this far, the day starts again. */
const NEW_DAY = 0.3;

type Spot = { x: number; y: number; width: number };

const mix = (a: number, b: number, share: number) => a + (b - a) * share;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** A spot inside an element, in pixels of the section. Offsets, not client rects: the arch slides in when the page opens. */
function spotIn(section: HTMLElement, element: HTMLElement, share: Spot): Spot {
  let left = 0;
  let top = 0;
  for (let node: HTMLElement | null = element; node && node !== section; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { x: left + element.offsetWidth * share.x, y: top + element.offsetHeight * share.y, width: element.offsetWidth * share.width };
}

/** One shaft of sun for the home opening: it lies on the portrait at the top of the page, travels down with the scroll
 *  to the person at the entrance, and then it melts away and the street lights up. */
export function SunPath({ sectionId, stageId, sceneId }: { sectionId: string; stageId: string; sceneId: string }) {
  const beam = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = document.getElementById(sectionId);
    const arch = document.querySelector<HTMLElement>(`#${stageId} .hero-arch`);
    const world = document.querySelector<HTMLElement>(`#${sceneId} .night-world`);
    const morning = document.querySelector<HTMLImageElement>(`#${sceneId} .night-day img`);
    const shaft = beam.current;
    if (!section || !arch || !world || !morning || !shaft) return;
    const savesData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let from: Spot = { x: 0, y: 0, width: 0 };
    let to = from;
    let distance = 1;
    let frame = 0;
    let timer = 0;
    let hasDay = false;

    const move = () => {
      frame = 0;
      const progress = still ? 0 : clamp(scrollY / distance);
      const x = mix(from.x, to.x, progress);
      const y = mix(from.y, to.y, progress);
      const width = mix(from.width, to.width, progress) / 100;
      const onPortrait = clamp(1 - progress * 1.4).toFixed(3);
      shaft.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(-21.8deg) scaleX(${width.toFixed(3)})`;
      section.style.setProperty("--sun-portrait", onPortrait);
      section.style.setProperty("--sun-entrance", clamp((progress - 0.45) * 2).toFixed(3));
      // without the morning picture the street is already in its night: the light only leaves the portrait
      section.style.setProperty("--sun-beam", hasDay ? "1" : onPortrait);
      if (!hasDay) return;
      if (progress > 0.97 && !timer) {
        timer = window.setTimeout(() => {
          section.dataset.sun = "evening";
        }, REST_MS);
      } else if (progress < NEW_DAY) {
        window.clearTimeout(timer);
        timer = 0;
        section.dataset.sun = "day";
      }
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(move);
    };
    const measure = () => {
      from = spotIn(section, arch, PORTRAIT);
      to = spotIn(section, world, ENTRANCE);
      distance = Math.max(1, section.offsetTop + to.y - innerHeight * REST_AT);
      schedule();
    };

    section.dataset.sun = "up";
    const size = new ResizeObserver(measure);
    size.observe(section);
    let cancelled = false;
    const prepareDay = async () => {
      morning.loading = "eager";
      try {
        await morning.decode();
      } catch {
        return; // the street simply stays in its night
      }
      if (cancelled || scrollY > distance * NEW_DAY) return; // too late to change a street already in view
      hasDay = true;
      schedule();
    };
    const stop = () => {
      cancelled = true;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("load", prepareDay);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      size.disconnect();
    };
    if (!still) {
      window.addEventListener("scroll", schedule, { passive: true });
      // the morning pictures are extra: they come after the page, and not at all for someone saving data
      if (savesData) return stop;
      if (document.readyState === "complete") void prepareDay();
      else window.addEventListener("load", prepareDay, { once: true });
    }
    return stop;
  }, [sectionId, stageId, sceneId]);

  return (
    <div aria-hidden className="sun">
      <div className="sun-glow" />
      <div ref={beam} className="sun-beam">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
