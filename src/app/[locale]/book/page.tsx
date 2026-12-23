import type { Metadata } from "next";
import { SmartGuide } from "@/components/layout/smart-guide";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { BookingForm } from "./booking-form";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "book" });
  return { title: t("title"), description: t("subtitle"), alternates: { canonical: `/${locale}/book` } };
}

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("book");
  return (
    <Section>
      <PageHero tag={t("tag")} title={t("title")} subtitle={t("subtitle")} />
      <SmartGuide locale={locale as Locale} className="mb-8" />
      <BookingForm locale={locale === "ar" ? "ar" : "en"} />
    </Section>
  );
}
