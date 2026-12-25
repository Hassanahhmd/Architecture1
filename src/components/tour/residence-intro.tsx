import { Footprints, MessageCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section";
import { buildWhatsAppUrl } from "@/config/site";
import { cn } from "@/lib/cn";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** The tour itself: a page of its own (public/residence-tour), so links to it are plain links. */
export const walkUrl = (locale: string) => `${base}/residence-tour/?lang=${locale}`;

/** What the residence tour is, with its two buttons. Shared by the home page (on navy) and /tour. */
export function ResidenceIntro({ dark }: { dark?: boolean }) {
  const t = useTranslations("tour");
  return (
    <div>
      <SectionHeading tag={t("residence_tag")} title={t("residence_title")} subtitle={t("residence_text")} dark={dark} />
      <ul className={cn("-mt-4 mb-7 flex flex-wrap gap-2 text-[0.85rem]", dark ? "text-paper/90" : "text-ink-soft")}>
        {(["doors", "lights", "day", "finishes"] as const).map((fact) => (
          <li key={fact} className={cn("rounded-full border px-3 py-1", dark ? "border-paper/25" : "border-hairline")}>
            {t(`residence_${fact}`)}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <a href={walkUrl(useLocale())} className={buttonClasses()}>
          <Footprints size={18} aria-hidden />
          {t("residence_walk")}
        </a>
        <ButtonLink href={buildWhatsAppUrl(t("residence_message"))} variant={dark ? "light" : "outline"} external>
          <MessageCircle size={18} aria-hidden />
          {t("residence_cta")}
        </ButtonLink>
      </div>
      <p className={cn("mt-4 max-w-xl text-[0.8rem]", dark ? "text-paper/75" : "text-ink-soft")}>{t("residence_note")}</p>
    </div>
  );
}
