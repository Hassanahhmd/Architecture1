import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { farCars, frame, nearCars } from "./cars";
import { visitors, walkers } from "./people";
import { SceneControls } from "./scene-controls";
import { DrivingCar, Sprite, Stroller } from "./street-life";
import "./night-scene.css";

const folder = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/hero/scene`;
const sceneId = "night-scene";

const top = (y: number) => ({ top: `${(y / frame.height) * 100}%` });

/** The Kabbani facade as a living street: people stroll in the forecourt and
 *  behind the glass, and cars pass on both roads, behind and in front of the planting. */
export function NightScene({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <div className="relative mt-2 md:-mt-6 lg:-mt-16">
      <div id={sceneId} role="img" aria-label={t("projects.hero_caption")} className="night-scene skeleton skeleton-dark">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${folder}/night-phone.webp`} width={760} height={730} />
          <img src={`${folder}/night-wide.webp`} alt="" width={2000} height={800} loading="lazy" className="night-base" />
        </picture>
        <canvas className="night-wind" aria-hidden />
        <div className="night-world">
          {visitors.map((walker) => (
            <Stroller key={walker.who} walker={walker} inside />
          ))}
          {walkers.map((walker) => (
            <Stroller key={walker.who} walker={walker} />
          ))}
          <Sprite file="facade-front" width={2000} height={264} className="night-layer" style={top(262)} />
          {farCars.map((car) => (
            <DrivingCar key={car.model} car={car} direction="left" />
          ))}
          <Sprite file="median" width={2000} height={88} className="night-layer" style={top(512)} />
          {nearCars.map((car) => (
            <DrivingCar key={car.model} car={car} direction="right" />
          ))}
          <Sprite file="hedge" width={2000} height={26} className="night-layer" style={top(704)} />
          <i className="night-drift" />
          <i className="night-drift" />
          <i className="night-drift" />
        </div>
        <div className="night-sky" />
        <div className="night-dark" />
      </div>
      {/* Under the picture on phones, so the cars stay visible. On wider screens it sits on the physical left:
          the quick-actions button floats over the bottom-right corner in both languages. */}
      <div className="flex flex-wrap items-center gap-2 px-5 pt-3 pb-5 md:absolute md:bottom-5 md:left-6 md:p-0">
        <SceneControls
          sceneId={sceneId}
          labels={{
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
