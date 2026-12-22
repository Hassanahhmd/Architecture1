import Image from "next/image";
import { useTranslations } from "next-intl";
import "./hero-identity.css";

/** Copies of the name stacked under the front face; together they read as the thickness of a sign. */
const DEPTH_LAYERS = 11;

/** The architect framed by a lit arch, with his name standing in front like the illuminated sign of a building. */
export function HeroIdentity() {
  const t = useTranslations("hero");
  const name = t("name");
  return (
    <>
      <div className="hero-stage">
        <div className="hero-arch">
          {/* the h1 right below already says who this is */}
          <Image src="/images/hero/hassan-bust.webp" alt="" width={502} height={436} loading="eager" fetchPriority="high" sizes="420px" className="hero-portrait" />
        </div>
        <div className="hero-name">
          {Array.from({ length: DEPTH_LAYERS }, (_, index) => DEPTH_LAYERS - index).map((depth) => (
            <span
              key={depth}
              aria-hidden
              className="hero-name-side"
              style={{ "--depth": depth, "--shade": `${Math.round(30 + (depth / DEPTH_LAYERS) * 60)}%` } as React.CSSProperties}
            >
              {name}
            </span>
          ))}
          <h1 className="hero-name-front">{name}</h1>
        </div>
      </div>
      <p className="mt-7 text-center text-[length:var(--text-step-1)] text-orange">{t("subtitle")}</p>
    </>
  );
}
