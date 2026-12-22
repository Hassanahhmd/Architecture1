import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Calculator } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { addOnsPerM2, defaultSelection, flatAddOns, milestones, tiers, units, type TierKey, type UnitKey } from "@/features/estimator/pricing";
import { computeEstimate, formatEGP, formatRange } from "@/features/estimator/logic";
import { finishingCostGuide, guidePublished, guideSlug, guideUpdated, type GuideSection } from "@/features/guides/finishing-cost";
import type { Locale } from "@/i18n/routing";
import { ogImage } from "@/config/site";

const base = "https://hassanahhmd.github.io/Architecture1";

/** The guide's worked example: 160 m² apartment, Essential package, gypsum ceilings and the armoured door. */
const example = computeEstimate({ ...defaultSelection, unit: "apartment", tier: "essential", area: 160, gypsum: true, door: true, smart: false, hvac: false });

function asLocale(value: string): Locale {
  return value === "ar" ? "ar" : "en";
}

function fill(text: string, locale: Locale) {
  return text
    .replace("{total}", formatRange(example.total, locale))
    .replace("{min}", String(example.timeline.min))
    .replace("{max}", String(example.timeline.max));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const guide = finishingCostGuide[locale];
  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/${locale}/guides/${guideSlug}`,
      languages: { ar: `/ar/guides/${guideSlug}`, en: `/en/guides/${guideSlug}` },
    },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      publishedTime: guidePublished,
      images: [ogImage],
    },
  };
}

export default async function FinishingCostGuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations();
  const guide = finishingCostGuide[locale];
  const money = (value: number) => `${formatEGP(value, locale)} ${t("est.currency")}`;

  const rows: Record<NonNullable<GuideSection["table"]>, [string, string][]> = {
    tiers: (Object.keys(tiers) as TierKey[]).map((tier) => [t(`tier.${tier}_name`), `${formatRange(tiers[tier], locale)} ${t("est.currency")} / ${t("est.m2")}`]),
    units: (Object.keys(units) as UnitKey[]).map((unit) => [t(`est.unit_${unit === "apartment" ? "apt" : unit}`), `× ${units[unit].toFixed(2)}`]),
    addons: [
      [t("est.add_gypsum"), `${money(addOnsPerM2.gypsum)} / ${t("est.m2")}`],
      [t("est.add_smart"), `${money(addOnsPerM2.smart)} / ${t("est.m2")}`],
      [t("est.add_hvac"), `${money(addOnsPerM2.hvac)} / ${t("est.m2")}`],
      [t("est.add_door"), money(flatAddOns.door)],
    ],
    milestones: milestones.map((percent, i) => [t(i === 1 ? "est.m2_label" : `est.m${i + 1}`), `${percent}%`]),
  };

  const url = `${base}/${locale}/guides/${guideSlug}/`;
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      inLanguage: locale,
      datePublished: guidePublished,
      dateModified: guideUpdated,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: locale === "ar" ? "م. حسن لاشين" : "Eng. Hassan Lasheen", url: `${base}/${locale}/about/` },
      image: `${base}/og.png`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: fill(item.a, locale) },
      })),
    },
  ];

  return (
    <Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
      <PageHero tag={t("guide.tag")} title={guide.title} subtitle={guide.description} />
      <article className="mx-auto max-w-3xl">
        <p className="text-[0.8rem] text-ink-soft">
          {guide.updated}: <time dateTime={guideUpdated}>{guideUpdated}</time>
        </p>
        <p className="mt-4 text-[length:var(--text-step-0)] leading-relaxed text-ink">{guide.intro}</p>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-[1.5rem] text-ink">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-ink-soft">{fill(paragraph, locale)}</p>
            ))}
            {section.table ? (
              <table className="mt-4 w-full border-collapse text-[0.9rem]">
                <tbody>
                  {rows[section.table].map(([label, value]) => (
                    <tr key={label} className="border-b border-hairline">
                      <th scope="row" className="py-2.5 pe-4 text-start font-normal text-ink">{label}</th>
                      <td className="py-2.5 text-end font-medium whitespace-nowrap text-olive">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
          </section>
        ))}

        <section className="mt-12 rounded-md bg-sand p-6">
          <h2 className="font-display text-[1.4rem] text-ink">{t("guide.faq")}</h2>
          <dl className="mt-4 space-y-5">
            {guide.faq.map((item) => (
              <div key={item.q}>
                <dt className="font-medium text-ink">{item.q}</dt>
                <dd className="mt-1 text-ink-soft">{fill(item.a, locale)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10">
          <ButtonLink href={`/${locale}/estimator`}>
            <Calculator size={18} aria-hidden />
            {guide.cta}
          </ButtonLink>
        </p>
      </article>
    </Section>
  );
}
