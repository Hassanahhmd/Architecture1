import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/ui/section";
import { ResidenceIntro, walkUrl } from "./residence-intro";
import { TourStage } from "./tour-host";

/** The home page's invitation to the residence tour: pressing the architect or the picture opens it. */
export function TourSpot() {
  const t = useTranslations("tour");
  const walk = walkUrl(useLocale());
  return (
    <Section tone="navy">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        <ResidenceIntro dark />
        <TourStage
          says={t("host_look")}
          media={
            <a href={walk} className="group relative block aspect-9/16 overflow-hidden rounded-[1.6rem] bg-night shadow-2xl ring-4 ring-paper/15">
              <Image src="/images/tour/residence-tall.webp" alt={t("residence_picture")} fill sizes="(min-width: 640px) 23rem, 52vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
            </a>
          }
        />
      </div>
    </Section>
  );
}
