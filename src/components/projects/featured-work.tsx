import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { LayoutGrid } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { featuredWork, getProject } from "@/features/projects/data";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";

/** Tile spans, matched by position to `featuredWork`. They fill a 2-column grid on phones and 4 on desktop. */
const spans = [
  "col-span-2 row-span-2",
  "col-span-2",
  "",
  "",
  "",
  "",
  "col-span-2",
];

/** The strongest projects as one image wall, right after the hero. */
export function FeaturedWork({ locale }: { locale: Locale }) {
  const t = useTranslations();
  return (
    <Section tone="alabaster" className="!py-12 md:!py-20">
      <SectionHeading tag={t("projects.tag")} title={t("projects.featured_title")} subtitle={t("projects.featured_subtitle")} />
      <ul className="grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:gap-4 lg:auto-rows-[17rem] lg:grid-cols-4">
        {featuredWork.map(({ slug, image, focus }, index) => {
          const project = getProject(slug);
          if (!project) return null;
          return (
            <li key={slug} className={cn(spans[index])}>
              <Link
                href={`/${locale}/projects/${slug}`}
                className="skeleton skeleton-dark group relative block size-full overflow-hidden rounded-md bg-navy-dark outline-offset-4"
              >
                {/* the picture grows into the one on the project page */}
                <ViewTransition name={`project-${slug}`} share="picture" default="none">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 40vw, 60vw"}
                    style={{ objectPosition: focus }}
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </ViewTransition>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/80 to-transparent px-3 pt-10 pb-3 text-[0.82rem] leading-snug font-medium text-paper md:px-4 md:text-[0.95rem]">
                  {project.title[locale]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-8">
        <ButtonLink href={`/${locale}/projects`} variant="brass">
          <LayoutGrid size={18} aria-hidden />
          {t("hero.view_work")}
        </ButtonLink>
      </p>
    </Section>
  );
}
