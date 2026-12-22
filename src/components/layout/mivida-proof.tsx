import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";

/* Design renders lead everywhere on the site; the photos of the finished store follow on the project page. */
const shots = ["mivida-lounge", "mivida-partition", "mivida-main-space"];

/** The strongest built project, kept to one slim card inside the introduction so it never covers the facade. */
export function MividaProof({ locale }: { locale: Locale }) {
  const t = useTranslations("hero.proof");
  return (
    <Link
      href={`/${locale}/projects/retail-mivida`}
      className="group flex items-center gap-3 rounded-md border border-paper/20 bg-paper/[0.06] p-2 transition-colors hover:border-orange/70 hover:bg-paper/10"
    >
      <span className="flex shrink-0 gap-1">
        {shots.map((shot, index) => (
          <Image
            key={shot}
            src={`/images/projects/thumbs/${shot}.webp`}
            alt=""
            width={64}
            height={72}
            loading="eager"
            className={`h-18 w-14 rounded-sm object-cover sm:w-16 ${index === 2 ? "max-sm:hidden" : ""}`}
          />
        ))}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2 leading-tight">
          <strong className="text-[1.15rem] font-semibold text-orange">{t("area")}</strong>
          <span aria-hidden className="text-paper/50">/</span>
          <strong className="text-[1.15rem] font-semibold text-orange">{t("days")}</strong>
        </span>
        <span className="block text-[0.86rem] font-medium">{t("title")}</span>
        <span className="block text-[0.74rem] leading-snug text-paper/75">
          <span className="max-sm:hidden">{t("detail")} · </span>
          {t("renders")}
        </span>
      </span>
      <ArrowUpRight size={18} aria-hidden className="shrink-0 text-orange transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" />
    </Link>
  );
}
