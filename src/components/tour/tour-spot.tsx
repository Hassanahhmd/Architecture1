import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { buildWhatsAppUrl } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { FilmPoster, phoneFrame } from "./film-poster";
import { TourIntro, WalkButton } from "./tour-intro";
import { TourStage } from "./tour-host";

/** Where the newest tour stands on /tour, for links that lead straight to it. */
export const homeTourId = "home-tour";

/** The home page's invitation to the newest tour: pressing him opens the walk, pressing the picture opens the film on /tour. */
export function TourSpot({ locale }: { locale: Locale }) {
  const t = useTranslations("tour");
  const tour = `/${locale}/tour#${homeTourId}`;
  return (
    <Section tone="navy">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        <TourIntro>
          <WalkButton />
          <ButtonLink href={buildWhatsAppUrl(t("home_message"))} variant="light" external>
            <MessageCircle size={18} aria-hidden />
            {t("home_cta")}
          </ButtonLink>
        </TourIntro>
        <TourStage
          pose="point"
          says={t("host_look")}
          media={
            <Link href={tour} className={`group ${phoneFrame}`}>
              <FilmPoster />
            </Link>
          }
        />
      </div>
    </Section>
  );
}
