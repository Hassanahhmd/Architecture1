import { Footprints, MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section";
import { buildWhatsAppUrl } from "@/config/site";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Where this tour stands on /tour. */
export const residenceTourId = "residence-tour";

/** The residence whose doors, lights and time of day answer to the visitor. The tour is a page of its own (public/residence-tour). */
export function ResidenceTour() {
  const t = useTranslations("tour");
  const walk = `${base}/residence-tour/?lang=${useLocale()}`;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <SectionHeading tag={t("residence_tag")} title={t("residence_title")} subtitle={t("residence_text")} />
        <ul className="-mt-4 mb-7 flex flex-wrap gap-2 text-[0.85rem] text-ink-soft">
          {(["doors", "lights", "day", "finishes"] as const).map((fact) => (
            <li key={fact} className="rounded-full border border-hairline px-3 py-1">
              {t(`residence_${fact}`)}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <a href={walk} className={buttonClasses()}>
            <Footprints size={18} aria-hidden />
            {t("residence_walk")}
          </a>
          <ButtonLink href={buildWhatsAppUrl(t("residence_message"))} variant="outline" external>
            <MessageCircle size={18} aria-hidden />
            {t("residence_cta")}
          </ButtonLink>
        </div>
        <p className="mt-4 max-w-xl text-[0.8rem] text-ink-soft">{t("residence_note")}</p>
      </div>
      <a href={walk} className="block overflow-hidden rounded-sm border border-hairline">
        {/* Plain <img>: one picture already saved at the size it is shown. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/images/tour/residence.webp`} alt={t("residence_picture")} width={1280} height={720} decoding="async" className="h-auto w-full" />
      </a>
    </div>
  );
}
