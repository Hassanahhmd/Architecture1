import { useTranslations } from "next-intl";
import { Check, Send, Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/config/site";

/** Design Scape Library: the SketchUp kitchen library on sale at the licence server's /get page. */
export const LIBRARY_SHOP_URL = "https://eng-hassan-lasheen.kitchenforge.workers.dev/get";
// Static export on GitHub Pages: plain <video> URLs need the base path that next/image adds on its own.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const FEATURE_KEYS = ["f1", "f2", "f3", "f4"] as const;

export function LibraryShowcase() {
  const t = useTranslations("lib");
  const telegram = site.socials.find((s) => s.key === "telegram")?.href;
  return (
    <Section id="library" tone="sand">
      {/* md:pl-24 keeps the video clear of the fixed shortcut stack at bottom-left (see tour-fab.tsx), as in the footer */}
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center md:pl-24">
        <div>
          <SectionHeading tag={t("tag")} title={t("title")} subtitle={t("subtitle")} />
          <ul className="space-y-2.5">
            {FEATURE_KEYS.map((key) => (
              <li key={key} className="flex items-start gap-2.5 text-[0.95rem] text-ink-soft">
                <Check size={18} className="mt-0.5 shrink-0 text-olive" aria-hidden />
                {t(key)}
              </li>
            ))}
          </ul>
          <p className="mt-5 inline-flex items-center gap-1.5 text-[0.9rem] text-ink-soft">
            <Star size={16} className="fill-orange text-orange" aria-hidden />
            <span className="font-semibold text-ink" dir="ltr">4.8</span> {t("rating")}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={LIBRARY_SHOP_URL} external>{t("cta_trial")}</ButtonLink>
            <ButtonLink href={LIBRARY_SHOP_URL + "#plans"} variant="outline" external>{t("cta_plans")}</ButtonLink>
            {telegram ? (
              <ButtonLink href={telegram} variant="outline" external>
                <Send size={16} aria-hidden /> {t("cta_telegram")}
              </ButtonLink>
            ) : null}
          </div>
        </div>
        <Reveal className="mx-auto w-full max-w-[17rem]">
          <video
            className="aspect-9/16 w-full rounded-lg border border-hairline bg-olive-dark shadow-lg"
            src={`${BASE}/library/demo.mp4`}
            poster={`${BASE}/library/demo.jpg`}
            preload="none"
            controls
            playsInline
            aria-label={t("video_label")}
          />
        </Reveal>
      </div>
    </Section>
  );
}
