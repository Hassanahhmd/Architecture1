import type { Metadata } from "next";
import { SmartGuide } from "@/components/layout/smart-guide";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, Images, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactCard } from "@/components/layout/contact-card";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { buildWhatsAppUrl, site } from "@/config/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const nav = await getTranslations({ locale, namespace: "nav" });
  const about = await getTranslations({ locale, namespace: "studio" });
  return {
    title: nav("about"),
    description: about("subtitle"),
    alternates: { canonical: `/${locale}/about` },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const steps = ["c1", "c2", "c3", "c4"] as const;
  const checks = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

  return (
    <>
      <Section id="studio">
        <PageHero tag={t("studio.tag")} title={t("studio.title")} subtitle={t("studio.subtitle")} />

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <figure>
            <div className="skeleton relative aspect-4/3 overflow-hidden rounded-md bg-sand">
              <Image src="/images/projects/mivida-main-space.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-[0.78rem] text-ink-soft">{t("hero.proof.renders")}</figcaption>
          </figure>
          <div>
            <SectionHeading tag={t("studio.case_tag")} title={t("studio.case_title")} subtitle={t("studio.case_body")} />
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-dark text-orange">{index + 1}</span>
                  <div>
                    <h3 className="font-semibold">{t(`studio.${step}_t`)}</h3>
                    <p className="mt-0.5 text-[0.92rem] text-ink-soft">{t(`studio.${step}_b`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <ButtonLink href={`/${locale}/projects/retail-mivida`}>{t("studio.case_cta")}</ButtonLink>
            </p>
          </div>
        </div>
        <SmartGuide locale={locale as Locale} className="mt-10" />
      </Section>

      <Section tone="navy" id="supervision">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <Image src="/images/profile-face.webp" alt="" width={160} height={160} className="size-28 shrink-0 rounded-full border border-paper/30 object-cover md:size-40" />
          <div className="text-paper">
            <h2 className="text-[length:var(--text-step-2)] font-semibold">{t("studio.who_title")}</h2>
            <p className="mt-3 max-w-2xl text-paper/90">{t("studio.who_body")}</p>
            <p className="mt-2 max-w-2xl text-[0.86rem] text-paper/75">{t("studio.who_edu")}</p>
            <p className="mt-4">
              <ButtonLink href={site.portfolio} variant="light" external>{t("studio.who_cv")}</ButtonLink>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper" id="handover">
        <SectionHeading title={t("studio.q_title")} subtitle={t("studio.q_subtitle")} />
        <ul className="grid gap-3 md:grid-cols-2">
          {checks.map((check) => (
            <li key={check} className="flex items-start gap-3 rounded-md border border-hairline bg-alabaster p-4">
              <Check size={20} className="mt-0.5 shrink-0 text-navy" aria-hidden />
              {t(`studio.${check}`)}
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <ButtonLink href={`/${locale}/estimator`} variant="outline">{t("studio.cta_estimate")}</ButtonLink>
        </p>
      </Section>

      <Section tone="night" id="contact">
        <SectionHeading tag={t("contact.tag")} title={t("contact.title")} subtitle={t("contact.desc")} dark />
        <ul className="grid gap-3 sm:grid-cols-2">
          <li>
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value={site.phoneDisplay}
              href={buildWhatsAppUrl(locale === "ar" ? "مرحبًا م. حسن، عايز أستشيرك في مشروع." : "Hi Hassan, I'd like to discuss a project.")}
              external
              ltr
            />
          </li>
          <li>
            <ContactCard icon={Phone} label={t("contact.phone_label")} value={site.phoneDisplay} href={`tel:${site.phone}`} ltr />
          </li>
          <li>
            <ContactCard icon={Mail} label={t("contact.email_label")} value={site.email} href={`mailto:${site.email}`} ltr />
          </li>
          <li>
            <ContactCard icon={Images} label={t("contact.behance_label")} value="Behance" href={site.behance} external />
          </li>
          <li className="sm:col-span-2">
            <ContactCard icon={MapPin} label={t("contact.loc_label")} value={t("contact.loc_val")} />
          </li>
        </ul>
      </Section>
    </>
  );
}
