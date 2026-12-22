"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { buildWhatsAppUrl } from "@/config/site";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";
import { LocaleSwitcher } from "./locale-switcher";
import "./navbar.css";

export function Navbar({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  const links = [
    { href: `/${locale}`, label: t("nav.home"), key: "home" },
    { href: `/${locale}/projects`, label: t("nav.projects"), key: "projects" },
    { href: `/${locale}/tour`, label: t("nav.tour"), key: "tour" },
    { href: `/${locale}/estimator`, label: t("nav.estimator"), key: "estimator" },
    { href: `/${locale}/reels`, label: t("nav.reels"), key: "reels" },
    { href: `/${locale}/about`, label: t("nav.about"), key: "about" },
  ];

  const wa = buildWhatsAppUrl(
    locale === "ar" ? "مرحبًا م. حسن، عايز أستشيرك في مشروع." : "Hi Hassan, I'd like to discuss a project.",
  );

  const isActive = (href: string, key: string) => (key === "home" ? pathname.replace(/\/$/, "") === href : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-paper/15 bg-night text-paper">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-3 px-4 min-[360px]:px-5 md:px-10">
        <Link href={`/${locale}`} className="flex min-h-11 items-center gap-3">
          <ArchMark />
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap font-semibold tracking-tight">{t("nav.name")}</span>
            <span className="hidden text-[0.78rem] text-orange sm:block">{t("nav.role")}</span>
          </span>
        </Link>

        <nav aria-label={t("nav.menu")} className="hidden items-center gap-5 text-[0.88rem] xl:gap-7 xl:text-[0.94rem] lg:flex">
          {links.map((link) => {
            const active = isActive(link.href, link.key);
            return (
              <Link
                key={link.key}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "nav-link inline-flex h-11 items-center whitespace-nowrap transition-colors hover:text-paper",
                  active ? "text-paper" : "text-paper/75",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher locale={locale} />
          <a
            href={wa}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t("contact.btn_whatsapp")}
            className="hidden h-11 items-center gap-2 rounded-full bg-orange px-3.5 text-[0.88rem] font-medium text-night transition-colors hover:bg-paper md:inline-flex xl:px-5"
          >
            <MessageCircle size={17} aria-hidden />
            <span className="md:max-xl:hidden">{t("contact.btn_whatsapp")}</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t("nav.menu")}
            className="inline-flex size-11 items-center justify-center rounded-full border border-paper/25 transition-colors hover:border-orange hover:text-orange lg:hidden"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="nav-panel absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-b border-paper/15 bg-night px-5 pb-6 lg:hidden">
        <nav aria-label={t("nav.menu")} className="flex flex-col">
          {links.map((link) => {
            const active = isActive(link.href, link.key);
            return (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b border-paper/12 py-3.5 text-[1.1rem] transition-colors hover:text-orange",
                  active ? "text-orange" : "text-paper",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={wa}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-orange px-5 font-medium text-night"
          >
            <MessageCircle size={18} aria-hidden />
            {t("contact.btn_whatsapp")}
          </a>
        </nav>
      </div>
    </header>
  );
}

/** The two drawn arches of the hero, as a small mark. */
function ArchMark() {
  return (
    <svg viewBox="0 0 28 34" width={28} height={34} fill="none" strokeWidth={1.5} aria-hidden className="shrink-0 max-[359px]:hidden">
      <path d="M1 34V14a13 13 0 0 1 26 0v20" stroke="currentColor" />
      <path d="M6 34V14a8 8 0 0 1 16 0v20" className="stroke-orange" />
    </svg>
  );
}
