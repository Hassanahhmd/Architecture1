"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Wind } from "./wind-canvas";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Labels = { pause: string; play: string };

/** Pause button. Also starts the moving air once the page has settled. */
export function SceneControls({ sceneId, labels }: { sceneId: string; labels: Labels }) {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const visible = useRef(false);
  const wind = useRef<Wind | null>(null);

  useEffect(() => {
    const scene = document.getElementById(sceneId);
    const canvas = scene?.querySelector("canvas");
    const picture = scene?.querySelector<HTMLImageElement>("picture img");
    if (!scene || !canvas || !picture || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    // the whole street rests while nobody can see it
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (visible.current) settle();
      scene.toggleAttribute("data-idle", !visible.current);
      wind.current?.setRunning(visible.current && !pausedRef.current);
    });
    const start = async () => {
      const map = new Image();
      map.src = `${basePath}/images/hero/scene/wind.webp`;
      try {
        const [{ startWind }] = await Promise.all([import("./wind-canvas"), map.decode(), picture.decode()]);
        if (cancelled) return;
        const started = startWind(canvas, picture, map);
        wind.current = started;
        started?.setRunning(visible.current && !pausedRef.current);
      } catch {
        // the still picture and the moving cars are already there, so the page loses only the breeze
      }
    };
    // the breeze is an extra: it downloads once the page has loaded and the street has come into view
    let timer = 0;
    const settle = () => {
      if (!timer && visible.current && document.readyState === "complete") timer = window.setTimeout(start, 900);
    };
    window.addEventListener("load", settle, { once: true });
    observer.observe(scene);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", settle);
      observer.disconnect();
      wind.current?.destroy();
      wind.current = null;
    };
  }, [sceneId]);

  const togglePaused = () => {
    const next = !paused;
    setPaused(next);
    pausedRef.current = next;
    wind.current?.setRunning(visible.current && !next);
    document.getElementById(sceneId)?.setAttribute("data-paused", String(next));
  };

  return (
    <button
      type="button"
      onClick={togglePaused}
      aria-label={paused ? labels.play : labels.pause}
      className="night-motion-button inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-paper/25 bg-night/80 text-paper transition-colors hover:border-orange hover:text-orange"
    >
      {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
    </button>
  );
}
