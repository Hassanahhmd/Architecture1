import type { Metadata } from "next";
import { SmartGuide } from "@/components/layout/smart-guide";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { HomeTour } from "@/components/tour/home-tour";
import { ResidenceTour, residenceTourId } from "@/components/tour/residence-tour";
import { homeTourId } from "@/components/tour/tour-spot";
import { TourViewer } from "./tour-viewer";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tour" });
  return { title: t("page_title"), description: t("page_desc"), alternates: { canonical: `/${locale}/tour` } };
}

export default async function TourPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <Section className="!pb-0">
        <PageHero tag={t("walk.type")} title={t("tour.page_title")} subtitle={t("tour.page_desc")} />
        <SmartGuide locale={locale as Locale} className="mb-10" />
      </Section>
      <Section id={residenceTourId}>
        <ResidenceTour />
      </Section>
      <Section id={homeTourId} tone="navy">
        <HomeTour />
      </Section>
      <Section>
        <SectionHeading title={t("tour.villa_title")} subtitle={t("walk.introText")} />
        <TourViewer locale={locale} />
        <p className="mt-6 text-[0.82rem] text-ink-soft">{t("walk.note")}</p>
      </Section>
    </>
  );
}
