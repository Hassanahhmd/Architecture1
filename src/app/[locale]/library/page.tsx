import type { Metadata } from "next";
import { SmartGuide } from "@/components/layout/smart-guide";
import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { LibraryShowcase } from "@/components/library/library-showcase";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "lib" });
  return { title: t("title"), description: t("subtitle"), alternates: { canonical: `/${locale}/library` } };
}

/** The kitchen library is for designers, so it lives on its own page, linked from the footer only. */
export default async function LibraryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <LibraryShowcase />
      <Section className="!pt-0">
        <SmartGuide locale={locale as Locale} />
      </Section>
    </>
  );
}
