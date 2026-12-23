import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CalendarCheck, Mail, MapPin, Phone } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { SectionCard } from "@/components/layout/section-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { AudiencePaths } from "@/components/layout/audience-paths";
import { DrawingStory } from "@/components/home-story/drawing-story";
import { ContactCard } from "@/components/layout/contact-card";
import { DesignProcess } from "@/components/layout/design-process";
import { HomeHero } from "@/components/layout/home-hero";
import { FeaturedWork } from "@/components/projects/featured-work";
import { TourSpot } from "@/components/tour/tour-spot";
import { SmartGuide } from "@/components/layout/smart-guide";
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
    { href: `/${locale}/about`, title: t("studio.who_title"), blurb: t("studio.subtitle"), image: "/images/projects/mivida-partition.webp" },
    { href: `/${locale}/tour`, title: t("tour.page_title"), blurb: t("tour.page_desc"), image: "/images/tour-poster-card.webp" },
    { href: `/${locale}/estimator`, title: t("est.title"), blurb: t("est.subtitle"), image: "/images/projects/kitchen-design.webp" },
  ];

  return (
    <>
      <HomeHero locale={locale} />

      <FeaturedWork locale={locale} />

      <TourSpot locale={locale} />

      <DrawingStory locale={locale} />

      <AudiencePaths locale={locale} />

      <Section tone="navy" className="!py-10 md:!py-24">
        <dl className="grid gap-x-5 gap-y-6 sm:grid-cols-3 lg:gap-8">
          {stats.map((stat, index) => (
            <Reveal key={stat.title} delay={index * 60}>
              <dt className="text-[length:var(--text-step-2)] font-semibold text-orange md:text-[length:var(--text-step-3)]"><bdi dir="ltr">{stat.value}</bdi></dt>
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
            <Reveal key={card.href} delay={index * 60} className={index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <SectionCard {...card} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="night">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <SectionHeading tag={t("contact.tag")} title={t("contact.title")} subtitle={t("contact.desc")} dark />
            <ButtonLink href={`/${locale}/book`}>
              <CalendarCheck size={18} aria-hidden />
              {t("contact.book_call")}
            </ButtonLink>
            <SmartGuide locale={locale} className="mt-8" />
          </div>
          <ul className="space-y-3">
            <li>
              <ContactCard icon={Phone} label={t("contact.phone_label")} value={site.phoneDisplay} href={`tel:${site.phone}`} ltr />
            </li>
            <li>
              <ContactCard icon={Mail} label={t("contact.email_label")} value={site.email} href={`mailto:${site.email}`} ltr />
            </li>
            <li>
              <ContactCard icon={MapPin} label={t("contact.loc_label")} value={t("contact.loc_val")} />
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
