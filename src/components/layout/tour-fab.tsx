"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Library } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";

/** Floating trial and tour shortcuts, fixed to the physical left edge in both locales. */
export function TourFab({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const pathname = usePathname() || "";
  const showTour = !/\/tour\/?$/.test(pathname);
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col items-center gap-3">
      <a
        href="https://eng-hassan-lasheen.kitchenforge.workers.dev/get"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("libraryFab")}
        title={t("libraryFab")}
        className="library-fab relative grid size-[4.8rem] shrink-0 place-items-center rounded-full bg-brass text-ink shadow-lg ring-2 ring-alabaster transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
      >
        <span aria-hidden="true" className="library-fab-ring absolute inset-0 rounded-full ring-2 ring-olive" />
        <Library className="size-8" strokeWidth={1.8} aria-hidden="true" />
      </a>
      {showTour && (
        <Link
          href={`/${locale}/tour`}
          aria-label={t("tourFab")}
          title={t("tourFab")}
          className="tour-fab relative grid size-[4.8rem] shrink-0 place-items-center rounded-full bg-olive shadow-lg ring-2 ring-alabaster transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <span aria-hidden="true" className="tour-fab-ring absolute inset-0 rounded-full ring-2 ring-orange" />
          <Image
            src="/images/tour-fab.jpg"
            alt=""
            width={120}
            height={120}
            className="size-full rounded-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 grid size-8 place-items-center rounded-full bg-olive text-alabaster ring-2 ring-alabaster"
          >
            <Box className="size-5" strokeWidth={2} />
          </span>
        </Link>
      )}
    </div>
  );
}
