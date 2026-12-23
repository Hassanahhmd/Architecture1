import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { SocialIcon } from "@/components/ui/social-icon";

export function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <footer className="border-t border-paper/10 bg-night px-5 pt-12 pb-8 text-paper md:px-10">
      {/* pr-16 keeps the links clear of the fixed quick-links button at bottom-right (see tour-fab.tsx); wide screens have room beside the page */}
      <div className="mx-auto w-full max-w-6xl pr-16 min-[1340px]:pr-0">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-lg font-semibold">{t("footer.name")}</p>
            <div className="mt-3 flex flex-col gap-2 text-[0.9rem] text-paper/80">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-orange">
                <Mail size={15} aria-hidden className="shrink-0" /> <span>
                  {/* lets a narrow screen wrap the address after the @, not mid-word */}
                  {site.email.split("@")[0]}@<wbr />
                  {site.email.split("@")[1]}
                </span>
              </a>
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 transition-colors hover:text-orange">
                <Phone size={15} aria-hidden className="shrink-0" /> <bdi dir="ltr">{site.phoneDisplay}</bdi>
              </a>
            </div>
          </div>
          <div>
            <p className="text-[0.8rem] font-medium tracking-wide text-paper/60">{t("footer.follow")}</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {site.socials.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    title={social.label}
                    className="grid size-11 place-items-center rounded-full border border-paper/20 bg-paper/10 text-paper transition-[transform,background-color,color,border-color] duration-200 hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-olive-dark motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <SocialIcon name={social.key} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-paper/15 pt-6 text-[0.82rem] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {t("footer.name")} — {t("footer.rights")}
          </p>
          <Link href={`/${locale}/library`} className="transition-colors hover:text-orange">
            {t("footer.library")}
          </Link>
          <Link href={`/${locale}/reels`} className="transition-colors hover:text-orange">
            {t("nav.reels")}
          </Link>
          <Link href={`/${locale}#top`} className="inline-flex items-center gap-1.5 transition-colors hover:text-orange">
            <ArrowUp size={15} aria-hidden /> {t("footer.to_top")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
