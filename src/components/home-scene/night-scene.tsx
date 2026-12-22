import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { carStyle, farCars, frame, nearCars } from "./cars";
import { SceneControls } from "./scene-controls";
import "./night-scene.css";

const folder = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/hero/scene`;
const sceneId = "night-scene";

/* Plain <img>: these are small cut-outs that CSS animates, and the backdrop needs <picture> for the phone crop. */
function Layer({ file, className, style, width, height }: { file: string; className: string; style: React.CSSProperties; width: number; height: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${folder}/${file}.webp`} alt="" width={width} height={height} decoding="async" className={className} style={style} />;
}

const top = (y: number) => ({ top: `${(y / frame.height) * 100}%` });

/** The Kabbani facade as a living street: cars pass on both roads, behind and in front of the planting. */
export function NightScene({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <div className="relative mt-2 md:-mt-6 lg:-mt-16">
      <div id={sceneId} role="img" aria-label={t("projects.hero_caption")} className="night-scene">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${folder}/night-phone.webp`} width={760} height={730} />
          <img src={`${folder}/night-wide.webp`} alt="" width={2000} height={800} fetchPriority="high" className="night-base" />
        </picture>
        <canvas className="night-wind" aria-hidden />
        <div className="night-world">
          {farCars.map((car) => (
            <Layer key={car.file} file={car.file} width={car.w} height={car.h} className={"night-car night-car-far"} style={carStyle(car, "left")} />
          ))}
          <Layer file="median" width={2000} height={88} className="night-layer" style={top(512)} />
          {nearCars.map((car) => (
            <Layer key={car.file} file={car.file} width={car.w} height={car.h} className="night-car" style={carStyle(car, "right")} />
          ))}
          <Layer file="hedge" width={2000} height={26} className="night-layer" style={top(704)} />
        </div>
        <div className="night-sky" />
      </div>
      {/* Under the picture on phones, so the cars stay visible. On wider screens it sits on the physical left:
          the quick-actions button floats over the bottom-right corner in both languages. */}
      <div className="flex flex-wrap items-center gap-2 px-5 pt-3 pb-5 md:absolute md:bottom-5 md:left-6 md:p-0">
        <SceneControls
          sceneId={sceneId}
          labels={{
            soundOn: t("hero.sound_on"),
            soundOff: t("hero.sound_off"),
            soundError: t("hero.sound_error"),
            pause: t("hero.motion_pause"),
            play: t("hero.motion_play"),
          }}
        />
        <Link
          href={`/${locale}/projects/kabbani-facades`}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-paper/25 bg-night/80 px-3.5 py-1.5 text-[0.78rem] text-paper transition-colors hover:border-orange hover:text-orange"
        >
          {t("projects.hero_caption")}
          <ArrowUpRight size={14} className="rtl:-scale-x-100" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
