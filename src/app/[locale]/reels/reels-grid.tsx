"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";

/** Each reel: its TikTok id and its copy key in tiktok.json. Covers live in public/reels/<id>.webp. */
const reels = [
  { id: "7711057361452043541", key: "r1" },
  { id: "7711025198228720916", key: "r2" },
  { id: "7631296010379103508", key: "r3" },
  { id: "7627161276568931605", key: "r4" },
  { id: "7626809988186410261", key: "r5" },
  { id: "7619866596579839253", key: "r6" },
] as const;

export function ReelsGrid() {
  const t = useTranslations();
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reels.map(({ id, key }) => (
          <li key={id} className="overflow-hidden rounded-md border border-hairline bg-paper">
            <div className="relative aspect-9/16 bg-ink/90">
              {playing === id ? (
                <iframe
                  src={`https://www.tiktok.com/player/v1/${id}?controls=1&autoplay=1&loop=0&rel=0`}
                  title={t(`tiktok.${key}_title`)}
                  allow="encrypted-media; fullscreen; picture-in-picture"
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(id)}
                  className="skeleton skeleton-dark group absolute inset-0 flex items-center justify-center overflow-hidden text-alabaster"
                  aria-label={`${t(`tiktok.${key}_title`)} (${t("tiktok.title")})`}
                >
                  <Image
                    src={`/reels/${id}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-ink/25 transition-opacity group-hover:opacity-0" />
                  <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-ink/55 ring-2 ring-alabaster/70 backdrop-blur-sm">
                    <Play size={24} aria-hidden />
                  </span>
                </button>
              )}
            </div>
            <div className="px-4 py-3">
              <h2 className="text-[0.95rem] font-medium text-ink">{t(`tiktok.${key}_title`)}</h2>
              <p className="mt-1 text-[0.82rem] text-ink-soft">{t(`tiktok.${key}_desc`)}</p>
              <a
                href={`https://www.tiktok.com/@designscape_art/video/${id}`}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-block text-[0.8rem] text-olive hover:underline"
              >
                {t("tiktok.watch")}
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <a
          href="https://www.tiktok.com/@designscape_art"
          target="_blank"
          rel="noreferrer noopener"
          className="text-[0.9rem] text-olive hover:underline"
        >
          {t("tiktok.profile")} — @designscape_art
        </a>
      </p>
    </>
  );
}
