"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Box, Library, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

const MENU_ID = "quick-actions";

const pill =
  "flex items-center gap-3 rounded-full bg-paper py-2 ps-2 pe-4 text-[0.88rem] text-ink shadow-lg ring-1 ring-hairline transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass";

/**
 * One compact launcher at the bottom-right that opens the portfolio, library and tour shortcuts.
 * It replaced two large always-visible buttons that covered page content. The menu uses the
 * native Popover API, so Escape and outside clicks close it without any client state.
 */
export function TourFab({ locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const pathname = usePathname() || "";
  const showTour = !/\/tour\/?$/.test(pathname);
  /* On a phone the launcher floats over the home hero's button grid and hides the end of the
     last button. The hero already carries the portfolio and the tour as buttons, so on the home
     page the launcher stays out of the way until there is room for it. */
  const hideOnPhone = pathname === `/${locale}` || pathname === `/${locale}/`;
  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        aria-label={t("quickActions")}
        title={t("quickActions")}
        className={`library-fab print-hide fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-olive text-alabaster shadow-lg ring-2 ring-alabaster transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass${hideOnPhone ? " max-sm:hidden" : ""}`}
      >
        <span aria-hidden="true" className="library-fab-ring absolute inset-0 rounded-full ring-2 ring-orange" />
        <Plus className="size-7" strokeWidth={2} aria-hidden="true" />
      </button>

      <div
        id={MENU_ID}
        popover="auto"
        className="fixed inset-auto right-4 bottom-22 m-0 flex-col items-end gap-2 bg-transparent p-0 open:flex"
      >
        <a
          href={site.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("portfolioFab")}
          className={pill}
        >
          <span className="grid size-9 place-items-center rounded-full bg-olive-dark text-paper">
            <ArrowUpRight className="size-5 rtl:-scale-x-100" strokeWidth={2} aria-hidden="true" />
          </span>
          {t("portfolioShort")}
        </a>
        <a
          href="https://eng-hassan-lasheen.kitchenforge.workers.dev/get"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("libraryFab")}
          className={pill}
        >
          <span className="grid size-9 place-items-center rounded-full bg-brass text-ink">
            <Library className="size-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          {t("libraryShort")}
        </a>
        {showTour && (
          <Link href={`/${locale}/tour`} aria-label={t("tourFab")} className={pill}>
            <span className="grid size-9 place-items-center rounded-full bg-olive text-alabaster">
              <Box className="size-5" strokeWidth={2} aria-hidden="true" />
            </span>
            {t("tourShort")}
          </Link>
        )}
      </div>
    </>
  );
}
