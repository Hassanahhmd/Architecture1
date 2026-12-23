import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { HeroDepth } from "./hero-depth";
import "./hero-identity.css";

export const stageId = "hero-stage";

/** Height of each drafted word in its 1000-unit wide drawing. */
const wordHeight: Record<Locale, number> = { en: 252, ar: 287 };

/** The architect in front of a light arch, with his title in tall lettering between two drafting lines, running behind his head.
 *  The word leaves its middle free for him: the "I" in English, a long kashida in Arabic. */
export function HeroIdentity({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = useTranslations("hero");
  return (
    <div id={stageId} className="hero-stage">
      <HeroDepth stageId={stageId} />
      <div aria-hidden className="hero-frame hero-arch">
        <div className="hero-arch-lines" />
      </div>
      {/* decorative: the same title follows as text; the drawing is already vector, so it skips the optimiser */}
      <Image
        src={`/images/hero/word-${locale}.svg`}
        alt=""
        width={1000}
        height={wordHeight[locale]}
        loading="eager"
        unoptimized
        className="hero-word"
      />
      <div className="hero-frame hero-figure">
        <Image src="/images/hero/hassan-bust.webp" alt="" width={502} height={436} loading="eager" fetchPriority="high" sizes="440px" className="hero-portrait" />
        <span className="hero-portrait hero-sunlit" />
      </div>
      <div className="hero-text">
        <h1 className="hero-name">{t("name")}</h1>
        <p className="hero-role">{t("subtitle")}</p>
        <p className="hero-desc">{t("desc")}</p>
      </div>
      <div className="hero-actions">{children}</div>
    </div>
  );
}
