"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, Sparkles } from "lucide-react";

// Static export on GitHub Pages: a plain <video> URL needs the base path that next/image adds on its own.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type LibraryVideoProps = {
  label: string;
  badge: string;
  playCta: string;
  duration: string;
  platforms: string;
};

/** The library film in a phone frame: a poster with the play control under the title, then the real player on tap. */
export function LibraryVideo({ label, badge, playCta, duration, platforms }: LibraryVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function start() {
    setPlaying(true);
    videoRef.current?.play().catch(() => {
      // Playback refused (rare after a tap): the native controls are now shown, so the visitor can press play.
    });
  }

  return (
    <div className="relative mx-auto w-full max-w-[18.5rem] py-4">
      {/* a warm glow and a tilted back card give the frame depth against the sand background */}
      <div aria-hidden className="absolute -inset-x-12 top-[12%] bottom-[8%] rounded-full bg-orange/25 blur-3xl" />
      <div aria-hidden className="absolute inset-x-3 inset-y-6 -rotate-5 rounded-[2.25rem] bg-olive-dark/90 shadow-xl" />

      <div className="relative rounded-[2.4rem] bg-ink p-2 shadow-2xl ring-1 ring-ink/40">
        <div className="relative aspect-9/16 overflow-hidden rounded-[1.9rem] bg-olive-dark">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={`${BASE}/library/update.mp4`}
            preload="none"
            controls={playing}
            playsInline
            aria-label={label}
          />

          {!playing ? (
            <button
              type="button"
              onClick={start}
              aria-label={`${playCta}: ${label}`}
              className="group absolute inset-0 flex flex-col justify-end text-start focus-visible:outline-none"
            >
              <Image src="/library/update.webp" alt="" fill sizes="18.5rem" className="object-cover" />
              <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />

              <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-orange px-2.5 py-1 text-[0.75rem] font-semibold text-ink shadow-md">
                <Sparkles size={13} aria-hidden /> {badge}
              </span>

              <span className="relative flex items-center gap-3 p-4">
                <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-orange text-ink shadow-lg transition-transform duration-300 group-hover:scale-105 group-active:scale-95 group-focus-visible:ring-4 group-focus-visible:ring-paper/70">
                  <span aria-hidden className="absolute inset-0 rounded-full bg-orange/50 motion-safe:animate-ping" />
                  <Play size={22} className="relative ms-0.5 fill-ink" aria-hidden />
                </span>
                <span className="flex flex-col">
                  <span className="text-[1rem] font-semibold text-paper">{playCta}</span>
                  <span className="text-[0.8rem] text-paper/75">
                    <span dir="ltr">{duration}</span> · {platforms}
                  </span>
                </span>
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
