import Image from "next/image";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";

const folder = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/tours`;

/** The film at its full 1080 x 1920, the lighter file first for the browsers that can play it. */
export const filmFiles = [
  { src: `${folder}/home-tour-av1.mp4`, type: 'video/mp4; codecs="av01.0.08M.10, mp4a.40.2"' },
  { src: `${folder}/home-tour.mp4`, type: "video/mp4" },
];

export const phoneFrame = "relative block aspect-9/16 overflow-hidden rounded-[1.6rem] bg-night shadow-2xl ring-4 ring-paper/15";

/** The picture over the film until it plays. Its parent is the button or link, and carries the `group` class. */
export function FilmPoster() {
  const t = useTranslations("tour");
  return (
    <>
      <Image src="/images/tour/home-poster.webp" alt="" fill sizes="(min-width: 640px) 23rem, 52vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-night/90 via-night/5 to-transparent" />
      <span className="absolute start-3 top-3 rounded-full bg-orange px-3 py-1 text-[0.78rem] font-semibold text-navy-dark shadow-md">{t("new_badge")}</span>
      <span className="absolute inset-x-3 bottom-4 flex flex-col items-center gap-2 text-center text-paper">
        <span className="relative grid size-14 place-items-center rounded-full bg-orange text-navy-dark shadow-lg transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
          <span aria-hidden className="absolute inset-0 rounded-full bg-orange/50 motion-safe:animate-ping" />
          <Play size={22} className="relative ms-0.5 fill-navy-dark" aria-hidden />
        </span>
        <span dir="auto" className="text-[0.92rem] font-semibold">{t("home_play")}</span>
      </span>
    </>
  );
}
