"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/routing";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Shown = { title: string; status: string };

/** The cartoon architect (public/guide): he talks about the page he is on, asks three questions and writes the WhatsApp
 *  message. He is a block with a place of its own in the page, never over it. His code loads after the page is done,
 *  so it costs the first view nothing. */
export function SmartGuide({ locale, project, className }: { locale: Locale; project?: Shown; className?: string }) {
  const page = (usePathname() ?? "").split("/")[2] || "home";
  return (
    <div className={className}>
      <Script type="module" src={`${base}/guide/guide.js?v=1`} strategy="lazyOnload" />
      <site-guide lang={locale} page={page} project={project?.title} status={project?.status} />
    </div>
  );
}
