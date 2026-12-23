import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects, getProject } from "@/features/projects/data";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/projects/status-badge";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { FacadeLights } from "@/components/projects/facade-lights";
import { BeforeAfter } from "@/components/projects/before-after";
import { SmartGuide } from "@/components/layout/smart-guide";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title[locale as "ar" | "en"],
    description: project.description[locale as "ar" | "en"],
    alternates: { canonical: `/${locale}/projects/${slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  const t = await getTranslations();
  const l = locale as "ar" | "en";

  return (
    <Section>
      <PageHero title={project.title[l]} subtitle={project.description[l]}>
        <Link href={`/${locale}/projects`} className="mt-5 inline-block text-[0.85rem] text-brass-ink hover:underline">
          {t("nav.projects")}
        </Link>
        <p className="mt-4">
          <StatusBadge status={project.status} />
        </p>
        <p className="mt-2 text-[0.9rem] text-ink-soft">
          {project.client} · {project.tools.join(" · ")}
        </p>
      </PageHero>

      <div className="mt-8">
        <ProjectGallery
          slug={project.slug}
          notes={project.notes}
          locale={l}
          images={project.gallery.length ? project.gallery : [project.cover]}
          alt={project.title[l]}
          labels={{
            close: t("projects.close"),
            previous: t("walk.prev"),
            next: t("walk.next"),
            expand: t("projects.expand"),
            thumbnails: t("projects.thumbnails"),
            notes: t("projects.notes"),
            notesHint: t("projects.notes_hint"),
          }}
        />
      </div>

      <SmartGuide locale={l} project={{ title: project.title[l], status: project.status }} className="mt-8" />

      {project.lighting ? <FacadeLights lighting={project.lighting} title={project.title[l]} /> : null}

      {project.pairs ? <BeforeAfter pairs={project.pairs} locale={l} /> : null}

      {(() => {
        const position = projects.findIndex((item) => item.slug === project.slug);
        const prev = projects[(position - 1 + projects.length) % projects.length];
        const next = projects[(position + 1) % projects.length];
        return (
          <nav aria-label={t("nav.projects")} className="mt-12 flex items-center justify-between gap-4 border-t border-hairline pt-6">
            <Link href={`/${locale}/projects/${prev.slug}`} className="group max-w-[45%] text-[0.85rem] text-navy hover:underline">
              <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-ink-soft">{t("walk.prev")}</span>
              <span className="block truncate">{prev.title[l]}</span>
            </Link>
            <Link href={`/${locale}/projects/${next.slug}`} className="group max-w-[45%] text-end text-[0.85rem] text-navy hover:underline">
              <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-ink-soft">{t("walk.next")}</span>
              <span className="block truncate">{next.title[l]}</span>
            </Link>
          </nav>
        );
      })()}
    </Section>
  );
}
