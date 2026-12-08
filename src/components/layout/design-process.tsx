import { useTranslations } from "next-intl";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const steps = ["s1", "s2", "s3", "s4"] as const;

/** The client's journey in four stages, each with an approximate duration. */
export function DesignProcess() {
  const t = useTranslations("process");
  return (
    <Section tone="paper">
      <SectionHeading tag={t("tag")} title={t("title")} subtitle={t("subtitle")} />
      <ol className="relative grid gap-4 md:grid-cols-4 md:gap-5">
        <span aria-hidden className="absolute inset-x-6 top-6 hidden h-px bg-hairline md:block" />
        {steps.map((step, index) => (
          <Reveal key={step} as="li" delay={index * 80} className="group relative">
            <span className="relative z-10 grid size-12 place-items-center rounded-full bg-olive-dark font-display text-[1.25rem] text-orange ring-4 ring-paper transition-transform duration-300 group-hover:scale-110">
              {index + 1}
            </span>
            <div className="mt-4 rounded-md border border-hairline bg-alabaster p-5 transition-colors duration-300 group-hover:border-olive/40">
              <p className="inline-block rounded-xs bg-orange/15 px-2 py-0.5 text-[0.78rem] font-medium text-brass-ink">{t(`${step}_time`)}</p>
              <h3 className="mt-3 text-[1.05rem] font-semibold text-ink">{t(`${step}_title`)}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{t(`${step}_body`)}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <p className="mt-6 text-[0.8rem] text-ink-soft">{t("note")}</p>
    </Section>
  );
}
