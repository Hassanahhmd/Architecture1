import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, BadgeCheck, Box, Calculator, LayoutGrid } from "lucide-react";
import { NightScene } from "@/components/home-scene/night-scene";
import { SoundButton } from "@/components/home-scene/sound-button";
import { MividaProof } from "@/components/layout/mivida-proof";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

/** Call-to-action buttons share one size so the grid reads as a set. */
const heroCta = "h-12 w-full whitespace-nowrap max-sm:!px-2 max-sm:!text-[0.88rem]";

/** Home page opening: the introduction sits in the night sky above the living Kabbani street, so the first
 *  thing a visitor sees is the work itself. */
export function HomeHero({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <section id="top" className="night-stars relative overflow-hidden bg-night text-paper">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-x-12 gap-y-6 px-5 pt-8 md:px-10 md:pt-8 lg:grid-cols-2 lg:items-end">
        <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-2">
          <Badge tone="onDark">{t("hero.badge")}</Badge>
          <SoundButton labels={{ on: t("hero.sound_on"), off: t("hero.sound_off"), error: t("hero.sound_error") }} />
        </div>
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/images/profile-face.webp"
              alt=""
              width={80}
              height={80}
              loading="eager"
              className="size-16 shrink-0 rounded-full border border-paper/30 object-cover md:size-20"
            />
            <div>
              <h1 className="text-[length:var(--text-step-4)] leading-tight font-semibold">{t("hero.name")}</h1>
              <p className="text-[length:var(--text-step-1)] text-orange">{t("hero.subtitle")}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xl text-[length:var(--text-step-0)] text-paper/85">{t("hero.desc")}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-paper/80">
            {[t("edu.validation"), t("hero.written_quote")].map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <BadgeCheck size={16} className="shrink-0 text-orange" aria-hidden /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <MividaProof locale={locale} />
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <ButtonLink href={`/${locale}/projects`} className={heroCta}>
              <LayoutGrid size={18} aria-hidden />
              {t("hero.view_work")}
            </ButtonLink>
            <ButtonLink href={`/${locale}/estimator`} variant="paper" className={heroCta}>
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
        </div>
      </div>

      <NightScene locale={locale} />
    </section>
  );
}
