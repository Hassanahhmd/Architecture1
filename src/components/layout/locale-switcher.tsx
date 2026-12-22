"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { localeLabel, type Locale } from "@/i18n/routing";

/** One link to the other language, written in that language. */
export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const other: Locale = locale === "ar" ? "en" : "ar";
  return (
    <Link
      href={pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`)}
      hrefLang={other}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-paper/25 px-4 text-[0.88rem] text-paper transition-colors hover:border-orange hover:text-orange"
    >
      <Globe size={16} aria-hidden className="max-[359px]:hidden" />
      <span lang={other}>{localeLabel[other]}</span>
    </Link>
  );
}
