"use client";

import "./drawing-story.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";

const PICTURES = "/images/projects/";
/** When the steps are pressed instead of scrolled. The same condition as in drawing-story.css. */
const PRESSED = "(prefers-reduced-motion: reduce), (max-height: 600px)";
const steps = ["plan", "design", "built"] as const;
/** Where each step stands complete, as a share of the whole scroll. */
const STEP_AT = [0.27, 0.7, 1];
/** The story starts while the section is still rising: this share of the screen before it sticks. */
const EARLY = 0.45;
/** How much of the way to the scroll position each frame covers, so a mouse wheel does not jump. */
const FOLLOW = 0.16;

const share = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));

function paint(root: HTMLElement, at: number) {
  const render = share(at, 0.48, 0.66);
  const photo = share(at, 0.76, 0.94);
  const values = {
    "--plan": 0.12 + 0.88 * share(at, 0.02, 0.22),
    "--plan-out": share(at, 0.29, 0.38),
    "--lines": share(at, 0.33, 0.47),
    "--render": render,
    "--photo": photo,
    "--scan": photo > 0 ? photo : render,
  };
  for (const [name, value] of Object.entries(values)) root.style.setProperty(name, value.toFixed(4));
}

/** The Mivida store from its working drawing to the finished place, moved on by the scroll. */
export function DrawingStory({ locale }: { locale: Locale }) {
  const t = useTranslations("projects");
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const pressed = window.matchMedia(PRESSED);
    let shown = -1;
    let frame = 0;

    const target = () => {
      const box = node.getBoundingClientRect();
      const early = window.innerHeight * EARLY;
      return share(early - box.top, 0, box.height - window.innerHeight + early);
    };
    const move = () => {
      frame = 0;
      if (pressed.matches) return;
      const to = target();
      shown = shown < 0 || Math.abs(to - shown) < 0.0008 ? to : shown + (to - shown) * FOLLOW;
      paint(node, shown);
      setStep(shown < 0.4 ? 0 : shown < 0.8 ? 1 : 2);
      frame = shown === to ? 0 : requestAnimationFrame(move);
    };
    const wake = () => {
      frame ||= requestAnimationFrame(move);
    };
    // only listens while the section is on screen
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("resize", wake);
      } else {
        window.removeEventListener("scroll", wake);
        window.removeEventListener("resize", wake);
      }
      wake();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  const goTo = (index: number) => {
    const node = root.current;
    if (!node) return;
    if (window.matchMedia(PRESSED).matches) {
      paint(node, STEP_AT[index]);
      setStep(index);
      return;
    }
    const early = window.innerHeight * EARLY;
    const top = window.scrollY + node.getBoundingClientRect().top;
    window.scrollTo({ top: top - early + STEP_AT[index] * (node.offsetHeight - window.innerHeight + early) });
  };

  const picture = { fill: true, sizes: "(min-width: 1024px) 60vw, 100vw" } as const;
  return (
    <section ref={root} aria-labelledby="story-title" className="story blueprint bg-navy-dark text-paper">
      <div className="story-pin">
        <div className="story-frame">
          <div className="story-layer story-plan">
            <Image {...picture} src={`${PICTURES}story-mivida-plan.webp`} alt={t("story_plan_alt")} className="object-contain" />
          </div>
          <div className="story-layer story-lines" aria-hidden>
            <Image {...picture} src={`${PICTURES}story-mivida-lines.webp`} alt="" className="object-cover" />
          </div>
          <div className="story-layer story-render">
            <Image {...picture} src={`${PICTURES}story-mivida-render.webp`} alt={t("story_design_alt")} className="object-cover" />
          </div>
          <div className="story-layer story-photo">
            <Image {...picture} src={`${PICTURES}mivida-built-01-arches.webp`} alt={t("story_built_alt")} className="object-cover" />
          </div>
          <span aria-hidden className="story-scan" />
        </div>
        <div>
          <h2 id="story-title" className="text-[length:var(--text-step-3)] font-semibold">{t("story_title")}</h2>
          <p className="mt-2 text-[0.92rem] text-paper/85 lg:mt-3">{t("story_subtitle")}</p>
          <ol className="mt-4 grid grid-cols-3 gap-3 lg:mt-8 lg:grid-cols-1 lg:gap-5">
            {steps.map((name, index) => (
              <li key={name} className="story-step" data-on={step === index}>
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-current={step === index ? "step" : undefined}
                  className="block w-full cursor-pointer text-start"
                >
                  <span className="block h-0.5 overflow-hidden rounded-full bg-paper/25">
                    <span className="story-step-bar block h-full bg-orange" />
                  </span>
                  <span className={cn("mt-2 block text-[0.92rem] font-semibold lg:text-[1.15rem]", step === index && "text-orange")}>
                    {t(`story_${name}`)}
                  </span>
                  <span className="mt-0.5 hidden text-[0.88rem] leading-relaxed text-paper/85 lg:block">{t(`story_${name}_body`)}</span>
                </button>
              </li>
            ))}
          </ol>
          <Link
            href={`/${locale}/projects/retail-mivida`}
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.92rem] font-medium text-orange hover:underline lg:mt-6"
          >
            {t("story_link")}
            <ArrowUpRight size={16} aria-hidden className="rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}
