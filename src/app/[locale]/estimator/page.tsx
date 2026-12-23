import type { Metadata } from "next";
import { SmartGuide } from "@/components/layout/smart-guide";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { Estimator } from "./estimator";
import { tiers, type TierKey } from "@/features/estimator/pricing";
import { formatRange } from "@/features/estimator/logic";
import { guideSlug } from "@/features/guides/finishing-cost";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "est" });
  return { title: t("title"), description: t("subtitle"), alternates: { canonical: `/${locale}/estimator` } };
}

export default async function EstimatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <Section>
      <PageHero tag={t("est.tag")} title={t("est.title")} subtitle={t("est.subtitle")} />
      <Estimator locale={locale === "ar" ? "ar" : "en"} />
      <SmartGuide locale={locale as Locale} className="mt-8" />
      <section className="mt-16 print-hide" aria-labelledby="matrix-title">
        <p className="text-[0.78rem] tracking-[0.16em] text-brass-ink uppercase">{t("matrix.badge")}</p>
        <h2 id="matrix-title" className="mt-2 font-display text-[1.6rem]">{t("matrix.title")}</h2>
        <p className="mt-2 max-w-2xl text-[0.9rem] text-ink-soft">{t("matrix.desc")}</p>
        <p className="mt-2 text-[0.9rem]">
          <Link href={`/${locale}/guides/${guideSlug}`} className="text-navy underline-offset-4 hover:underline">{t("guide.read")}</Link>
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-start text-[0.85rem]">
            <thead>
              <tr className="border-b border-hairline text-ink-soft">
                <th scope="col" className="py-2 pe-4 text-start font-medium">{t("est.tier_label")}</th>
                <th scope="col" className="py-2 pe-4 text-start font-medium">{t("est.rate_label")}</th>
                <th scope="col" className="py-2 text-start font-medium">{t("est.includes_title")}</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(tiers) as TierKey[]).map((tier) => (
                <tr key={tier} className="border-b border-hairline align-top">
                  <th scope="row" className="py-3 pe-4 text-start font-medium">{t(`tier.${tier}_name`)}</th>
                  <td className="py-3 pe-6 whitespace-nowrap"><span dir="ltr">{formatRange(tiers[tier], locale === "ar" ? "ar" : "en")}</span> {t("est.currency")}</td>
                  <td className="py-3">{(["f1", "f2", "f3", "f4"] as const).map((f) => t(`tier.${tier}_${f}`)).join(locale === "ar" ? "، " : ", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[0.8rem] text-ink-soft">{t("est.excludes_note")}</p>
      </section>
    </Section>
  );
}
