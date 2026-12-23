import { Footprints } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import "./tour-host.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const folder = `${base}/images/tour`;

/** The home itself: a page of its own (public/home-tour) that the visitor walks through in the browser. */
export const walkUrl = (locale: string) => `${base}/home-tour/?lang=${locale}`;

/** What he is doing: pointing at the film beside him, or holding up his phone and asking for a message. */
const poses = ["point", "phone"] as const;
export type HostPose = (typeof poses)[number];

/** The cartoon architect beside a tour, with what he says over his head and a glint on his smile.
 *  Pressing him opens the walk.
 *  He points to the left of the screen in both languages, so `media` always stands on his left. */
export function TourStage({ media, says, pose, playing }: { media: React.ReactNode; says: React.ReactNode; pose: HostPose; playing?: boolean }) {
  const t = useTranslations("tour");
  const locale = useLocale();
  return (
    <div dir="ltr" className="tour-stage" data-pose={pose} data-playing={playing || undefined}>
      <div className="tour-media">{media}</div>
      <div className="tour-host">
        <p dir="auto" key={pose} className="tour-bubble">
          {says}
        </p>
        <a href={walkUrl(locale)} aria-label={t("host_walk")} className="tour-figure">
          {poses.map((name) => (
            // Plain <img>: a small cut-out that CSS animates, next/image would only add weight.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={name} src={`${folder}/architect-${name}.webp`} alt="" width={500} height={806} loading="lazy" decoding="async" className={`tour-pose tour-${name}`} />
          ))}
          <span aria-hidden className="tour-glint" />
          <span aria-hidden dir="auto" className="tour-walk">
            <Footprints size={18} />
            {t("home_walk")}
          </span>
        </a>
      </div>
    </div>
  );
}
