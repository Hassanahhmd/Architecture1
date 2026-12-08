import { useLocale, useTranslations } from "next-intl";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { beforeAfterPairs } from "@/features/before-after/pairs";
import { CompareSlider } from "./compare-slider";

/** Render vs. site reality: one comparison slider per photo pair. Renders nothing until pairs exist. */
export function BeforeAfterSection() {
  const t = useTranslations("ba");
  const locale = useLocale() === "en" ? "en" : "ar";
  if (beforeAfterPairs.length === 0) return null;
  return (
    <Section tone="alabaster">
      <SectionHeading title={t("title")} subtitle={t("desc")} />
      <div className="space-y-10">
        {beforeAfterPairs.map((pair) => (
          <Reveal key={pair.id}>
            <figure className="mx-auto max-w-4xl">
              <CompareSlider
                before={pair.before}
                after={pair.after}
                width={pair.width}
                height={pair.height}
                beforeLabel={t("raw_label")}
                afterLabel={t("fin_label")}
                alt={pair.label[locale]}
                sliderLabel={t("hint")}
              />
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.85rem] text-ink-soft">
                <span className="font-medium text-ink">{pair.label[locale]}</span>
                <span>{t("hint")}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
