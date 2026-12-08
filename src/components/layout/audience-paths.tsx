import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Calculator, Library } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";

const LIBRARY_URL = "https://eng-hassan-lasheen.kitchenforge.workers.dev/get";

const card =
  "group relative flex h-full flex-col overflow-hidden rounded-md p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass md:p-8";

/** Splits the home page into two clear paths: homeowners (design and finishing) and designers (the library). */
export function AudiencePaths({ locale }: { locale: Locale }) {
  const t = useTranslations("hero.paths");
  return (
    <section aria-label={t("tag")} className="px-3 pb-10 md:px-10 md:pb-16">
      <div className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-[1.25fr_1fr]">
        <Link href={`/${locale}/estimator`} className={cn(card, "bg-olive-dark text-paper")}>
          <Calculator aria-hidden className="absolute -end-6 -bottom-6 size-36 text-paper/5" strokeWidth={1.2} />
          <p className="text-[0.78rem] tracking-[0.16em] text-orange uppercase">{t("client.eyebrow")}</p>
          <h2 className="mt-3 text-[length:var(--text-step-2)] font-semibold">{t("client.title")}</h2>
          <p className="mt-3 max-w-md text-[0.92rem] text-paper/80">{t("client.body")}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.92rem] font-medium text-orange">
            {t("client.cta")}
            <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </span>
        </Link>
        <a
          href={LIBRARY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(card, "border border-hairline bg-sand text-ink")}
        >
          <Library aria-hidden className="absolute -end-6 -bottom-6 size-36 text-olive/10" strokeWidth={1.2} />
          <p className="text-[0.78rem] tracking-[0.16em] text-brass-ink uppercase">{t("designer.eyebrow")}</p>
          <h2 className="mt-3 text-[length:var(--text-step-2)] font-semibold">{t("designer.title")}</h2>
          <p className="mt-3 max-w-md text-[0.92rem] text-ink-soft">{t("designer.body")}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.92rem] font-medium text-olive">
            {t("designer.cta")}
            <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </span>
        </a>
      </div>
    </section>
  );
}
