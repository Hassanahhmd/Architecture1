import { Footprints } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { walkUrl } from "./residence-intro";
import "./tour-host.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const folder = `${base}/images/tour`;

/** The cartoon architect beside a tour, with what he says over his head and a glint on his smile.
 *  Pressing him opens the walk.
 *  He points to the left of the screen in both languages, so `media` always stands on his left. */
export function TourStage({ media, says }: { media: React.ReactNode; says: React.ReactNode }) {
  const t = useTranslations("tour");
  const locale = useLocale();
  return (
    <div dir="ltr" className="tour-stage">
      <div className="tour-media">{media}</div>
      <div className="tour-host">
        <p dir="auto" className="tour-bubble">
          {says}
        </p>
        <a href={walkUrl(locale)} aria-label={t("host_walk")} className="tour-figure">
          {/* Plain <img>: a small cut-out that CSS animates, next/image would only add weight. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${folder}/architect-point.webp`} alt="" width={500} height={806} loading="lazy" decoding="async" className="tour-pose" />
          <span aria-hidden className="tour-glint" />
          <span aria-hidden dir="auto" className="tour-walk">
            <Footprints size={18} />
            {t("residence_walk")}
          </span>
        </a>
      </div>
    </div>
  );
}
