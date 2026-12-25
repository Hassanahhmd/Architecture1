import { useLocale, useTranslations } from "next-intl";
import { ResidenceIntro, walkUrl } from "./residence-intro";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Where this tour stands on /tour. */
export const residenceTourId = "residence-tour";

/** The residence whose doors, lights and time of day answer to the visitor. The tour is a page of its own (public/residence-tour). */
export function ResidenceTour() {
  const t = useTranslations("tour");
  const walk = walkUrl(useLocale());
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
      <ResidenceIntro />
      <a href={walk} className="block overflow-hidden rounded-sm border border-hairline">
        {/* Plain <img>: one picture already saved at the size it is shown. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/images/tour/residence.webp`} alt={t("residence_picture")} width={1280} height={720} decoding="async" className="h-auto w-full" />
      </a>
    </div>
  );
}
