"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, ViewTransition, type ComponentProps, type ComponentType, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTranslations } from "next-intl";
import {
  categories,
  highlights,
  projects,
  type ProjectCategory,
} from "@/features/projects/data";
import { StatusBadge } from "@/components/projects/status-badge";
import { ModalSkeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { morphPicture } from "@/lib/picture-morph";
import type { Locale } from "@/i18n/routing";

const loadModal = () => import("@/components/projects/project-modal");
type ProjectModalProps = ComponentProps<Awaited<ReturnType<typeof loadModal>>["default"]>;

/** The first card is what a phone paints largest, so its picture goes ahead of the rest. */
const firstPicture = { loading: "eager", fetchPriority: "high" } as const;

/** The picture on show in the open project window, and the picture on a project's card. */
const windowPicture = () => document.querySelector<HTMLElement>("[role=dialog] [data-picture]");
const cardPicture = (slug: string) => document.querySelector<HTMLElement>(`[data-card-picture="${slug}"]`);

type Filter = ProjectCategory | "all";

/** A filter with no projects yet reads as an unfinished site, so it stays hidden until one is added. */
const shownCategories = categories.filter((category) => projects.some((p) => p.category === category));

const labels: Record<Filter, string> = {
  all: "projects.filter_all",
  architectural: "projects.filter_arch",
  interior: "projects.filter_interior",
  retail: "projects.filter_retail",
  industrial: "projects.filter_industrial",
};

export function ProjectsGrid({
  locale,
  initialFilter,
}: {
  locale: Locale;
  initialFilter: Filter;
}) {
  const t = useTranslations();
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [showAll, setShowAll] = useState(false);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  // the window's code comes when a card is pointed at, so it is usually here before the press
  const [ProjectModal, setProjectModal] = useState<ComponentType<ProjectModalProps> | null>(null);
  const wantModal = () => {
    if (!ProjectModal) loadModal().then((module) => setProjectModal(() => module.default), () => {});
  };
  const pushed = useRef(false);
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sync = () => {
      const slug = new URLSearchParams(window.location.search).get("project");
      setOpenSlug(slug && projects.some((p) => p.slug === slug) ? slug : null);
    };
    // Back closes the window: its picture shrinks into the card it came from
    const step = (event: PopStateEvent) => {
      if (event.hasUAVisualTransition) return sync(); // the browser already animated a swipe back
      const open = document.querySelector<HTMLElement>("[data-open-project]")?.dataset.openProject;
      morphPicture(open ? windowPicture() : null, () => flushSync(sync), () => (open ? cardPicture(open) : null));
    };
    const id = requestAnimationFrame(sync);
    window.addEventListener("popstate", step);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("popstate", step);
    };
  }, []);

  useEffect(() => {
    if (!openSlug || ProjectModal) return;
    let wanted = true;
    loadModal().then(
      (module) => wanted && setProjectModal(() => module.default),
      // the code did not arrive, so a full load is the way out; it replaces ?project= so Back still leaves
      () => wanted && window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${locale}/projects/${openSlug}/`),
    );
    return () => {
      wanted = false;
    };
  }, [openSlug, ProjectModal, locale]);

  const openProject = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.set("project", slug);
    window.history.pushState(null, "", url);
    pushed.current = true;
    morphPicture(cardPicture(slug), () => flushSync(() => setOpenSlug(slug)), windowPicture);
  };

  const closeProject = () => {
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState(null, "", url);
    setOpenSlug(null);
  };

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("category");
    if (!param || !(shownCategories as string[]).includes(param)) return;
    const id = requestAnimationFrame(() => setFilter(param as Filter));
    return () => cancelAnimationFrame(id);
  }, []);
  const list = useMemo(
    () =>
      filter === "all"
        ? showAll ? [...highlights, ...projects.filter((p) => !highlights.includes(p))] : highlights
        : projects.filter((p) => p.category === filter),
    [filter, showAll],
  );

  const selectFilter = (next: Filter) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {(["all", ...shownCategories] as Filter[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => selectFilter(key)}
            aria-pressed={filter === key}
            className={cn(
              "rounded-xs border px-3.5 py-2 text-[0.85rem] transition-colors",
              filter === key
                ? "border-navy bg-navy text-alabaster"
                : "border-hairline text-ink-soft hover:border-navy",
            )}
          >
            {t(labels[key])}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="rounded-md border border-dashed border-hairline bg-paper px-6 py-12 text-center text-ink-soft">
          {t("projects.filter_industrial")} — {t("projects.subtitle")}
        </p>
      ) : (
        <ul ref={grid} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project, index) => (
            <li key={project.slug}>
              <article className="group overflow-hidden rounded-md border border-hairline bg-paper">
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className="block w-full text-start"
                  data-in-place
                  onPointerEnter={wantModal}
                  onFocus={wantModal}
                  onClick={(event) => openProject(event, project.slug)}
                >
                  <div data-card-picture={project.slug} className="skeleton relative aspect-4/3 w-full overflow-hidden bg-sand">
                    <ViewTransition name={openSlug === project.slug ? undefined : `project-${project.slug}`} share="picture" default="none">
                      <Image
                        src={project.cover}
                        alt={project.title[locale]}
                        fill
                        {...(index === 0 ? firstPicture : undefined)}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                      />
                    </ViewTransition>
                    <span className="absolute top-3 start-3 rounded-xs bg-orange px-2 py-1 text-[0.72rem] font-medium text-navy-dark">
                      {t(labels[project.category])}
                    </span>
                    <StatusBadge status={project.status} className="absolute top-3 end-3" />
                    <span className="absolute bottom-3 end-3 rounded-xs bg-alabaster/90 px-2 py-1 text-[0.72rem] text-ink">
                      {project.gallery.length}
                    </span>
                  </div>
                  <div className="p-4">
                    <h2 className="text-[1rem] font-medium leading-snug">
                      {project.title[locale]}
                    </h2>
                    <p className="mt-1 text-[0.82rem] text-ink-soft">
                      {project.client}
                    </p>
                    <p className="mt-2 text-[0.76rem] text-brass-ink">
                      {project.tools.join(" · ")}
                    </p>
                  </div>
                </Link>
                <div className="border-t-2 border-orange bg-navy-dark px-4 py-2.5">
                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="text-[0.82rem] font-medium text-orange hover:underline"
                  >
                    {t("projects.view_details")}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
      {filter === "all" && !showAll ? (
        <p className="mt-8 text-center">
          <button
            type="button"
            onClick={() => {
              // the button goes away, so keyboard focus moves on to the first project it revealed
              flushSync(() => setShowAll(true));
              grid.current?.querySelectorAll<HTMLAnchorElement>("article > a")[highlights.length]?.focus();
            }}
            className="rounded-sm border border-navy px-5 py-3 text-[0.92rem] font-medium text-navy transition-colors hover:bg-navy hover:text-alabaster"
          >
            {t("projects.show_all", { count: projects.length })}
          </button>
        </p>
      ) : null}
      {openSlug && (ProjectModal ? <ProjectModal slug={openSlug} locale={locale} onClose={closeProject} /> : <ModalSkeleton />)}
    </>
  );
}
