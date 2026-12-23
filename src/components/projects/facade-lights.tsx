"use client";

import "./facade-lights.css";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Lightbulb, LightbulbOff } from "lucide-react";
import type { FacadeLighting } from "@/features/projects/data";

/** How much of the picture must be on screen before its lights come on by themselves. */
const IN_VIEW = 0.6;

/** One facade at dusk and at night. The lights spread along it, once by themselves and then by the button.
 *  Without JavaScript the night render shows. */
export function FacadeLights({ lighting, title }: { lighting: FacadeLighting; title: string }) {
  const t = useTranslations("projects");
  const frame = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLit(true);
        observer.disconnect();
      },
      { threshold: IN_VIEW },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const size = { width: lighting.width, height: lighting.height, sizes: "(min-width: 1024px) 72rem, 92vw" };
  const Icon = lit ? LightbulbOff : Lightbulb;
  return (
    <section className="mt-12" aria-labelledby="lights-title">
      <h2 id="lights-title" className="text-[length:var(--text-step-2)] font-semibold">{t("lights_title")}</h2>
      <p className="mt-1 text-[0.9rem] text-ink-soft">{t("lights_hint")}</p>
      <div ref={frame} data-lit={lit} className="facade-lights skeleton relative mt-5 overflow-hidden rounded-md bg-navy-dark">
        <Image {...size} src={lighting.dusk} alt="" className="block h-auto w-full" />
        <Image {...size} src={lighting.night} alt={title} className="facade-lights-night absolute inset-0 size-full" />
        <button
          type="button"
          onClick={() => setLit(!lit)}
          aria-pressed={lit}
          className="absolute start-3 bottom-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-navy-dark/85 px-4 text-[0.88rem] font-medium text-paper hover:bg-navy-dark"
        >
          <Icon size={17} aria-hidden className="text-orange" />
          {t("lights_button")}
        </button>
      </div>
    </section>
  );
}
