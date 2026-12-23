import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Calculator, Store } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";

const card =
  "group relative flex h-full flex-col overflow-hidden rounded-md p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass md:p-8";

/** Splits the home page into two clear paths: homeowners and commercial clients. */
export function AudiencePaths({ locale }: { locale: Locale }) {
  const t = useTranslations("hero.paths");
  return (
    <section aria-label={t("tag")} className="px-3 py-10 md:px-10 md:py-16">
      <div className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-[1.25fr_1fr]">
        <Link href={`/${locale}/estimator`} className={cn(card, "blueprint bg-navy-dark text-paper")}>
          <Calculator aria-hidden className="absolute -end-6 -bottom-6 size-36 text-paper/5" strokeWidth={1.2} />
          <p className="text-[0.78rem] tracking-[0.16em] text-orange uppercase">{t("client.eyebrow")}</p>
          <h2 className="mt-3 text-[length:var(--text-step-2)] font-semibold">{t("client.title")}</h2>
          <p className="mt-3 max-w-md text-[0.92rem] text-paper/80">{t("client.body")}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.92rem] font-medium text-orange">
            {t("client.cta")}
            <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </span>
        </Link>
        <Link href={`/${locale}/projects/retail-mivida`} className={cn(card, "border border-hairline bg-sand text-ink")}>
          <Store aria-hidden className="absolute -end-6 -bottom-6 size-36 text-navy/10" strokeWidth={1.2} />
          <p className="text-[0.78rem] tracking-[0.16em] text-brass-ink uppercase">{t("commercial.eyebrow")}</p>
          <h2 className="mt-3 text-[length:var(--text-step-2)] font-semibold">{t("commercial.title")}</h2>
          <p className="mt-3 max-w-md text-[0.92rem] text-ink-soft">{t("commercial.body")}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.92rem] font-medium text-navy">
            {t("commercial.cta")}
            <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </span>
        </Link>
      </div>
    </section>
  );
}
