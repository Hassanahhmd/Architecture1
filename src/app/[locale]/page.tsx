import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarCheck } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { SectionCard } from "@/components/layout/section-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { AudiencePaths } from "@/components/layout/audience-paths";
import { DesignProcess } from "@/components/layout/design-process";
import { HomeHero } from "@/components/layout/home-hero";
import { FeaturedWork } from "@/components/projects/featured-work";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  return {
    title: `${t("name")} — ${t("subtitle")}`,
    description: t("desc"),
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/ar", en: "/en" },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeContent locale={locale as Locale} />;
}

function HomeContent({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const stats = [
    { value: "50+", title: t("stats.p1_title"), desc: t("stats.p1_desc") },
    { value: "4", title: t("stats.p3_title"), desc: t("stats.p3_desc") },
    { value: "6+", title: t("stats.p4_title"), desc: t("stats.p4_desc") },
  ];

  const cards = [
    { href: `/${locale}/about`, title: t("studio.who_title"), blurb: t("studio.subtitle"), image: "/images/projects/mivida-main-space.webp" },
    { href: `/${locale}/tour`, title: t("tour.title"), blurb: t("tour.desc"), image: "/images/tour-poster-card.webp" },
    { href: `/${locale}/estimator`, title: t("est.title"), blurb: t("est.subtitle"), image: "/images/projects/neoclassical-apartment.webp" },
    { href: `/${locale}/reels`, title: t("tiktok.title"), blurb: t("tiktok.subtitle"), image: "/images/projects/kitchen-design.webp" },
  ];

  return (
    <>
      <HomeHero locale={locale} />

      <FeaturedWork locale={locale} />

      <AudiencePaths locale={locale} />

      <Section tone="olive" className="!py-10 md:!py-24">
        <dl className="grid gap-x-5 gap-y-6 sm:grid-cols-3 lg:gap-8">
          {stats.map((stat, index) => (
            <Reveal key={stat.title} delay={index * 60}>
              <dt className="text-[length:var(--text-step-2)] font-semibold text-orange md:text-[length:var(--text-step-3)]" dir="ltr">{stat.value}</dt>
              <dd className="mt-1 text-[0.88rem] font-medium text-paper md:text-[0.95rem]">{stat.title}</dd>
              <dd className="mt-1 text-[0.76rem] leading-snug text-paper/80 md:text-[0.84rem]">{stat.desc}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <DesignProcess />

      <Section>
        <SectionHeading tag={t("projects.tag")} title={t("projects.title")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.href} delay={index * 60} className={index === 0 || index === cards.length - 1 ? "sm:col-span-2" : ""}>
              <SectionCard {...card} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="orange">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <SectionHeading tag={t("contact.tag")} title={t("contact.title")} subtitle={t("contact.desc")} invert />
            <ButtonLink href={`/${locale}/book`} variant="outline" className="mt-2 border-olive-dark bg-paper text-olive-dark">
              <CalendarCheck size={18} aria-hidden />
              {t("contact.book_call")}
            </ButtonLink>
          </div>
          <ul className="space-y-3 text-[0.92rem]">
            <li className="rounded-sm border border-hairline bg-paper px-4 py-3">
              <span className="block text-[0.75rem] tracking-wide text-brass-ink uppercase">{t("contact.phone_label")}</span>
              <a href={`tel:${site.phone}`} dir="ltr" className="font-medium hover:text-olive">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="rounded-sm border border-hairline bg-paper px-4 py-3">
              <span className="block text-[0.75rem] tracking-wide text-brass-ink uppercase">{t("contact.email_label")}</span>
              <a href={`mailto:${site.email}`} className="font-medium hover:text-olive">
                {site.email}
              </a>
            </li>
            <li className="rounded-sm border border-hairline bg-paper px-4 py-3">
              <span className="block text-[0.75rem] tracking-wide text-brass-ink uppercase">{t("contact.loc_label")}</span>
              <span className="font-medium">{t("contact.loc_val")}</span>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
