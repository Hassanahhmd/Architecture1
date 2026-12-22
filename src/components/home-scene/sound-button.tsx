"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { createNightSound, type NightSound } from "./night-sound";

type Labels = { on: string; off: string; error: string };

/** Turns the night sound on and off. Silent until the visitor asks for it. */
export function SoundButton({ labels }: { labels: Labels }) {
  const [sound, setSound] = useState<"off" | "on" | "error">("off");
  const player = useRef<NightSound | null>(null);

  useEffect(
    () => () => {
      player.current?.destroy();
      player.current = null;
    },
    [],
  );

  const toggle = async () => {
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
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-orange bg-night/80 py-1 ps-1 pe-3.5 text-[0.82rem] font-semibold text-paper transition-colors hover:bg-orange/20",
        sound === "on" && "bg-orange/20",
      )}
    >
      <span className={cn("night-sound-icon", sound === "off" && "night-sound-hint")} aria-hidden>
        {sound === "on" ? (
          <span className="night-bars">
            <i />
            <i />
            <i />
          </span>
        ) : (
          <Volume2 size={18} />
        )}
      </span>
      <span aria-live="polite">{{ on: labels.off, off: labels.on, error: labels.error }[sound]}</span>
    </button>
  );
}
