import { useTranslations } from "next-intl";
import { ArrowUpRight, BadgeCheck, Box, Calculator, LayoutGrid } from "lucide-react";
import { NightScene, sceneId } from "@/components/home-scene/night-scene";
import { SoundButton } from "@/components/home-scene/sound-button";
import { SunPath } from "@/components/home-scene/sun-path";
import { HeroIdentity, stageId } from "@/components/layout/hero-identity";
import { MividaProof } from "@/components/layout/mivida-proof";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

const sectionId = "top";

/** Call-to-action buttons share one size so the grid reads as a set. */
const heroCta = "h-12 w-full whitespace-nowrap max-sm:!px-2 max-sm:!text-[0.88rem] lg:!px-2 lg:!text-[0.9rem]";

/** Home page opening: the introduction sits in the night sky above the living Kabbani street, so the first
 *  thing a visitor sees is the work itself. */
export function HomeHero({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <section id={sectionId} className="night-stars relative overflow-hidden bg-night text-paper">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-x-12 gap-y-6 px-5 pt-8 md:px-10 md:pt-8 lg:grid-cols-2 lg:items-center">
        {/* above the stage, which slides up under this row on wide screens */}
        <div className="relative z-10 flex items-center justify-between gap-3 lg:col-span-2">
          <Badge tone="onDark">{t("hero.badge")}</Badge>
          <SoundButton labels={{ on: t("hero.sound_on"), off: t("hero.sound_off"), error: t("hero.sound_error") }} />
        </div>
        <div className="lg:col-span-2">
          <HeroIdentity locale={locale}>
            <div className="grid grid-cols-2 gap-2.5">
              <ButtonLink href={`/${locale}/projects`} className={cn(heroCta, "lg:col-span-2")}>
                <LayoutGrid size={18} aria-hidden />
                {t("hero.view_work")}
              </ButtonLink>
              <ButtonLink href={`/${locale}/estimator`} variant="paper" className={cn(heroCta, "lg:col-span-2")}>
                <Calculator size={18} aria-hidden />
                {t("hero.estimator")}
              </ButtonLink>
              <ButtonLink href={`/${locale}/tour`} variant="light" className={heroCta}>
                <Box size={18} aria-hidden />
                {t("nav.tour")}
              </ButtonLink>
              <ButtonLink href={site.portfolio} variant="light" external className={heroCta}>
                <ArrowUpRight size={18} className="rtl:-scale-x-100" aria-hidden />
                {t("hero.portfolio")}
              </ButtonLink>
            </div>
          </HeroIdentity>
        </div>

        <MividaProof locale={locale} />
        <ul className="flex flex-wrap content-center gap-x-5 gap-y-2 text-[0.82rem] text-paper/80">
          {[t("edu.validation"), t("hero.written_quote")].map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <BadgeCheck size={16} className="shrink-0 text-orange" aria-hidden /> {item}
            </li>
          ))}
        </ul>
      </div>

      <NightScene locale={locale} />
      <SunPath sectionId={sectionId} stageId={stageId} sceneId={sceneId} />
    </section>
  );
}
