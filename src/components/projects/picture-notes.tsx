"use client";

import { cn } from "@/lib/cn";
import type { PictureNote } from "@/features/projects/data";
import type { Locale } from "@/i18n/routing";

/** The gallery frame is 16:10 and a picture sits whole inside it, so a wider one touches its sides. */
const FRAME_RATIO = 16 / 10;

/** Dots on a picture. Pressing one names what is under it, in the line below the picture. They sit on the picture
 *  itself, not on the empty bands beside it, so `ratio` is the picture's own width over its height. */
export function PictureNotes({
  notes,
  open,
  onOpen,
  ratio,
  locale,
  label,
}: {
  notes: PictureNote[];
  open: PictureNote | null;
  onOpen: (note: PictureNote | null) => void;
  ratio: number;
  locale: Locale;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("pointer-events-none absolute inset-0 m-auto", ratio > FRAME_RATIO ? "w-full" : "h-full")}
      style={{ aspectRatio: ratio }}
    >
      {notes.map((note) => (
        <button
          key={note.text.en}
          type="button"
          onClick={() => onOpen(open === note ? null : note)}
          aria-pressed={open === note}
          aria-label={note.text[locale]}
          className="group pointer-events-auto absolute grid size-11 -translate-1/2 cursor-pointer place-items-center"
          style={{ left: `${note.x}%`, top: `${note.y}%` }}
        >
          <span
            aria-hidden
            className={cn(
              "size-4 rounded-full border-2 border-paper bg-orange shadow-[0_0_0_4px_rgb(0_0_0/0.28)] transition-transform duration-200 group-hover:scale-125 motion-reduce:transition-none",
              open === note && "scale-140 bg-navy",
            )}
          />
        </button>
      ))}
    </div>
  );
}
