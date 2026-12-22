import { useTranslations } from "next-intl";
import type { ProjectStatus } from "@/features/projects/data";
import { cn } from "@/lib/cn";

/** Says plainly whether a project was executed or is a design, so a render never passes for finished work. */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const t = useTranslations("projects");
  return (
    <span
      className={cn(
        "inline-block rounded-xs px-2 py-1 text-[0.72rem] font-medium",
        status === "built" ? "bg-olive-dark text-paper" : "bg-paper text-ink ring-1 ring-hairline",
        className,
      )}
    >
      {t(`status_${status}`)}
    </span>
  );
}
