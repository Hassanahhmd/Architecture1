"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, ViewTransition } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PictureNote } from "@/features/projects/data";
import type { Locale } from "@/i18n/routing";
import { PictureNotes } from "./picture-notes";

const GalleryFullscreen = dynamic(() => import("./gallery-fullscreen"), { ssr: false });

/** Gallery viewer for a project page: one large frame, thumbnails, arrow keys
 *  (mirrored in RTL) and a full-screen view closed with Escape. Thumbnails are
 *  real links to the image, so the page still works with JavaScript disabled. */
export function ProjectGallery({
  slug,
  images,
  alt,
  labels,
  notes,
  locale,
}: {
  slug: string;
  images: string[];
  alt: string;
  labels: { close: string; previous: string; next: string; expand: string; thumbnails: string; notes: string; notesHint: string };
  /** by picture address */
  notes?: Record<string, PictureNote[]>;
  locale: Locale;
}) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [ratio, setRatio] = useState(0); // width over height of the picture on show, 0 until one has loaded
  const [openNote, setOpenNote] = useState<PictureNote | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const list = images.length ? images : [""];
  const spots = notes?.[list[index]];
  const note = openNote && spots?.includes(openNote) ? openNote : null; // moving to another picture closes it

  const step = useCallback(
    (direction: 1 | -1) => setIndex((current) => (current + direction + list.length) % list.length),
    [list.length],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement) return; // the before/after sliders use the arrow keys too
      const rtl = document.documentElement.dir === "rtl";
      if (event.key === "ArrowRight") step(rtl ? -1 : 1);
      if (event.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <div>
      {/* on a phone an upright picture gets an upright frame, or it would be a thin strip in the middle */}
      <ViewTransition name={`project-${slug}`} share="picture" default="none">
      <div
        data-picture
        className={cn(
          "skeleton relative aspect-16/10 w-full overflow-hidden rounded-md bg-sand transition-[aspect-ratio] duration-300 motion-reduce:transition-none",
          ratio > 0 && ratio < 1 && "max-md:aspect-4/5",
        )}
      >
        {/* the key drops the old picture at once, so a slow connection shows the next one loading */}
        <Image
          key={list[index]}
          src={list[index]}
          alt={`${alt} ${index + 1}`}
          fill
          sizes="(min-width: 1024px) 60vw, 92vw"
          className="object-contain"
          onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => setRatio(naturalWidth / naturalHeight)}
          loading="eager"
          fetchPriority="high"
        />
        {ratio > 0 && spots ? (
          <PictureNotes notes={spots} open={note} onOpen={setOpenNote} ratio={ratio} locale={locale} label={labels.notes} />
        ) : null}
        <button
          ref={opener}
          type="button"
          onClick={() => setExpanded(true)}
          aria-label={labels.expand}
          className="absolute end-3 top-3 rounded-xs bg-alabaster/90 p-2 text-ink"
        >
          <Expand size={16} aria-hidden />
        </button>
      </div>
      </ViewTransition>
      {spots ? (
        <p aria-live="polite" className={cn("mt-2 text-[0.9rem] max-md:min-h-12", note ? "font-medium text-ink" : "text-ink-soft")}>
          {note ? note.text[locale] : labels.notesHint}
        </p>
      ) : null}

      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className="rounded-sm border border-hairline p-2">
          <ChevronLeft size={18} className="rtl:-scale-x-100" aria-hidden />
        </button>
        <ul aria-label={labels.thumbnails} className="flex flex-1 gap-2 overflow-x-auto">
          {list.map((src, i) => (
            <li key={src + i} className="shrink-0">
              <a
                href={src}
                onClick={(event) => {
                  event.preventDefault();
                  setIndex(i);
                }}
                aria-current={i === index}
                aria-label={`${alt} ${i + 1}`}
                className={cn(
                  "skeleton relative block h-14 w-20 overflow-hidden rounded-xs border bg-sand",
                  i === index ? "border-navy" : "border-hairline",
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </a>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => step(1)} aria-label={labels.next} className="rounded-sm border border-hairline p-2">
          <ChevronRight size={18} className="rtl:-scale-x-100" aria-hidden />
        </button>
      </div>

      {expanded && (
        <GalleryFullscreen
          list={list}
          index={index}
          alt={alt}
          labels={labels}
          step={step}
          onClose={() => setExpanded(false)}
          opener={opener}
        />
      )}
    </div>
  );
}
