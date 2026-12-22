"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import { createNightSound, type NightSound } from "./night-sound";
import type { Wind } from "./wind-canvas";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const button =
  "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-paper/25 bg-night/80 px-3.5 text-[0.78rem] text-paper transition-colors hover:border-orange hover:text-orange";

type Labels = { soundOn: string; soundOff: string; soundError: string; pause: string; play: string };

/** Sound and pause buttons. Also starts the moving air once the page has settled. */
export function SceneControls({ sceneId, labels }: { sceneId: string; labels: Labels }) {
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState<"off" | "on" | "error">("off");
  const pausedRef = useRef(false);
  const wind = useRef<Wind | null>(null);
  const player = useRef<NightSound | null>(null);

  useEffect(() => {
    const scene = document.getElementById(sceneId);
    const canvas = scene?.querySelector("canvas");
    const picture = scene?.querySelector<HTMLImageElement>("picture img");
    if (!scene || !canvas || !picture || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let visible = true;
    const update = () => wind.current?.setRunning(visible && !pausedRef.current);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const start = async () => {
      const map = new Image();
      map.src = `${basePath}/images/hero/scene/wind.webp`;
      try {
        const [{ startWind }] = await Promise.all([import("./wind-canvas"), map.decode(), picture.decode()]);
        if (cancelled) return;
        wind.current = startWind(canvas, picture, map);
        observer.observe(scene);
      } catch {
        // the still picture and the moving cars are already there, so the page loses only the breeze
      }
    };
    let timer = 0;
    const settle = () => {
      timer = window.setTimeout(start, 900);
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", settle);
      observer.disconnect();
      wind.current?.destroy();
      wind.current = null;
      player.current?.destroy();
      player.current = null;
    };
  }, [sceneId]);

  const togglePaused = () => {
    const next = !paused;
    setPaused(next);
    pausedRef.current = next;
    wind.current?.setRunning(!next);
    document.getElementById(sceneId)?.setAttribute("data-paused", String(next));
  };

  const toggleSound = async () => {
    if (sound === "on") {
      player.current?.stop();
      setSound("off");
      return;
    }
    setSound("on");
    try {
      // created inside the tap itself: iOS Safari keeps a player made later silent
      player.current ??= createNightSound();
      await player.current.play();
    } catch {
      setSound("error");
    }
  };

  return (
    <>
      <button type="button" onClick={toggleSound} className={button}>
        {sound === "on" ? (
          <span className="night-bars" aria-hidden>
            <i />
            <i />
            <i />
          </span>
        ) : (
          <Volume2 size={15} aria-hidden />
        )}
        <span aria-live="polite">{{ on: labels.soundOff, off: labels.soundOn, error: labels.soundError }[sound]}</span>
      </button>
      <button
        type="button"
        onClick={togglePaused}
        aria-label={paused ? labels.play : labels.pause}
        className={`${button} night-motion-button w-9 justify-center !px-0`}
      >
        {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
      </button>
    </>
  );
}
