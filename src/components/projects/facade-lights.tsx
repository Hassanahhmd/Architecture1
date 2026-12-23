"use client";

import "./facade-lights.css";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";
import type { FacadeLighting } from "@/features/projects/data";

/** One facade at night, and by day for whoever asks: the daylight picture downloads with the first press. */
export function FacadeLights({ lighting, title }: { lighting: FacadeLighting; title: string }) {
  const t = useTranslations("projects");
  const [asked, setAsked] = useState(false);
  const [lit, setLit] = useState(true);
  const showDay = () => (asked ? setLit(false) : setAsked(true));
  const size = { width: lighting.width, height: lighting.height, sizes: "(min-width: 1024px) 72rem, 92vw" };
  const Icon = lit ? Sun : Moon;
  return (
    <section className="mt-12" aria-labelledby="lights-title">
      <h2 id="lights-title" className="text-[length:var(--text-step-2)] font-semibold">{t("lights_title")}</h2>
      <p className="mt-1 text-[0.9rem] text-ink-soft">{t("lights_hint")}</p>
      <div data-lit={lit} className="facade-lights skeleton relative mt-5 overflow-hidden rounded-md bg-navy-dark">
        {asked && <Image {...size} src={lighting.day} alt="" loading="eager" onLoad={() => setLit(false)} className="absolute inset-0 size-full" />}
        <Image {...size} src={lighting.night} alt={title} className="facade-lights-night relative block h-auto w-full" />
        <button
          type="button"
          onClick={() => (lit ? showDay() : setLit(true))}
          className="absolute start-3 bottom-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-navy-dark/85 px-4 text-[0.88rem] font-medium text-paper hover:bg-navy-dark"
        >
          <Icon size={17} aria-hidden className="text-orange" />
          {t(lit ? "lights_day" : "lights_night")}
        </button>
      </div>
    </section>
  );
}
