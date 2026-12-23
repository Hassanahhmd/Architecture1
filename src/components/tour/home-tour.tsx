"use client";

import { useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/config/site";
import { track } from "@/lib/track";
import { filmFiles, FilmPoster, phoneFrame } from "./film-poster";
import { TourIntro, WalkButton } from "./tour-intro";
import { TourStage } from "./tour-host";

/** The newest tour on /tour: the film plays in place, and from then on he holds up his phone and asks for a message. */
export function HomeTour() {
  const t = useTranslations("tour");
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const message = buildWhatsAppUrl(t("home_message"));

  const start = () => {
    setPlaying(true);
    track("home_tour_play");
    film.current?.play().catch(() => {
      // Playback refused (rare after a press): the controls are showing now, so the visitor can press play.
    });
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
      <TourIntro>
        <WalkButton />
        <ButtonLink href={message} variant="light" external>
          <MessageCircle size={18} aria-hidden />
          {t("home_cta")}
        </ButtonLink>
      </TourIntro>
      <TourStage
        pose={playing ? "phone" : "point"}
        playing={playing}
        says={
          playing ? (
            <a href={message} target="_blank" rel="noreferrer noopener" className="underline decoration-orange decoration-2 underline-offset-4">
              {t("host_message")}
            </a>
          ) : (
            t("host_look")
          )
        }
        media={
          <div className={phoneFrame}>
            <video ref={film} preload="none" controls={playing} playsInline aria-label={t("home_film_label")} className="absolute inset-0 h-full w-full object-cover">
              {filmFiles.map((file) => (
                <source key={file.src} {...file} />
              ))}
            </video>
            {!playing && (
              <button type="button" onClick={start} className="group absolute inset-0 text-start">
                <FilmPoster />
              </button>
            )}
          </div>
        }
      />
    </div>
  );
}
