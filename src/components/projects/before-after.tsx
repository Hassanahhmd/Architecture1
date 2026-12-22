"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import type { BeforeAfterPair } from "@/features/projects/data";
import type { Locale } from "@/i18n/routing";

const START = 50;
/** Pixels a finger moves sideways before it takes the line, so scrolling over a picture leaves it alone. */
const PULL_START = 6;

/** One spot under a draggable line. The mouse and the finger pull it from anywhere on the picture, and a
 *  range input carries the keyboard and screen readers. Without JavaScript half of each stage shows.
 *  "Before" is always on the left, in both languages, to match the direction of the slider. */
function Slider({ pair, locale }: { pair: BeforeAfterPair; locale: Locale }) {
  const t = useTranslations("projects");
  const [position, setPosition] = useState(START);
  const press = useRef<{ x: number; on: boolean } | null>(null);
  const place = pair.place[locale];

  const put = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setPosition(Math.round(Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100))));
  };
  const take = (event: PointerEvent<HTMLDivElement>) => {
    press.current = { x: event.clientX, on: true };
    event.currentTarget.setPointerCapture(event.pointerId);
    put(event);
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (event.pointerType === "mouse") take(event);
    else press.current = { x: event.clientX, on: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = press.current;
    if (start && (start.on || Math.abs(event.clientX - start.x) > PULL_START)) take(event);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (press.current) put(event);
    press.current = null;
  };

  return (
    <li className="mb-6 break-inside-avoid">
      <div dir="ltr">
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { press.current = null; }}
          className="skeleton relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-md bg-sand has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-3 has-[input:focus-visible]:outline-olive"
        >
          <PairImage pair={pair} src={pair.after} alt={`${t("after")}: ${place}`} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <PairImage pair={pair} src={pair.before} alt={`${t("before")}: ${place}`} />
          </div>
          <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-paper shadow-[0_0_12px_rgb(0_0_0/0.5)]" style={{ left: `${position}%` }}>
            <span className="absolute top-1/2 left-1/2 grid size-9 -translate-1/2 place-items-center rounded-full bg-paper text-ink shadow-md">↔</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-label={t("compare", { place })}
            className="pointer-events-none absolute inset-0 m-0 size-full opacity-0"
          />
        </div>
        <p className="mt-2 flex justify-between text-[0.8rem] font-medium text-ink-soft">
          <span>{t("before")}</span>
          <span>{t("after")}</span>
        </p>
      </div>
      <p className="text-[0.9rem]">{place}</p>
    </li>
  );
}

/** The frame takes the pair's own shape, so nothing is cropped and nothing jumps while it loads. */
function PairImage({ pair, src, alt }: { pair: BeforeAfterPair; src: string; alt: string }) {
  return <Image src={src} alt={alt} width={pair.width} height={pair.height} sizes="(min-width: 768px) 45vw, 92vw" className="block h-auto w-full" draggable={false} />;
}

export function BeforeAfter({ pairs, locale }: { pairs: BeforeAfterPair[]; locale: Locale }) {
  const t = useTranslations("projects");
  if (!pairs.length) return null;
  return (
    <section className="mt-10" aria-labelledby="pairs-title">
      <h2 id="pairs-title" className="text-[length:var(--text-step-2)] font-semibold">{t("pairs_title")}</h2>
      <p className="mt-1 text-[0.9rem] text-ink-soft">{t("pairs_hint")}</p>
      <ul className="mt-5 gap-6 md:columns-2">
        {pairs.map((pair) => (
          <Slider key={pair.after} pair={pair} locale={locale} />
        ))}
      </ul>
    </section>
  );
}
