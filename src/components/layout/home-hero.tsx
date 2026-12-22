import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowUpRight, BadgeCheck, Box, Calculator, LayoutGrid } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Call-to-action buttons share one size so the grid reads as a set. */
const heroCta = "h-12 w-full whitespace-nowrap max-sm:!px-2 max-sm:!text-[0.88rem]";

/** Home page opening: the introduction sits in the night sky of the Kabbani facade render, which fades
 *  into the section colour, so the first thing a visitor sees is the work itself. */
export function HomeHero({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <section id="top" className="overflow-hidden bg-night text-paper">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-x-12 gap-y-6 px-5 pt-9 md:px-10 md:pt-12 lg:grid-cols-2 lg:items-end">
        <div>
          <Badge tone="onDark">{t("hero.badge")}</Badge>
          <div className="mt-5 flex items-center gap-4">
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
        </div>

        <div>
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
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-paper/80">
            {[t("edu.validation"), t("hero.written_quote")].map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <BadgeCheck size={16} className="shrink-0 text-orange" aria-hidden /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link href={`/${locale}/projects/kabbani-facades`} className="group relative mt-2 block -outline-offset-4 md:-mt-6 lg:-mt-16">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${basePath}/images/hero/kabbani-phone.webp`} width={760} height={730} />
          <img
            src={`${basePath}/images/hero/kabbani-wide.webp`}
            alt=""
            width={2000}
            height={800}
            fetchPriority="high"
            className="h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_18%)]"
          />
        </picture>
        {/* Physical left: the quick-actions button floats over the bottom-right corner in both languages. */}
        <span className="absolute bottom-3 left-3 inline-flex max-w-[calc(100%-5.5rem)] items-center gap-1.5 rounded-xs bg-night/85 px-3 py-1.5 text-[0.78rem] text-paper group-hover:text-orange md:bottom-5 md:left-6">
          {t("projects.hero_caption")}
          <ArrowUpRight size={14} className="rtl:-scale-x-100" aria-hidden />
        </span>
      </Link>
    </section>
  );
}
