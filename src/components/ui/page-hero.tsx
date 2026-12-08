import { cn } from "@/lib/cn";

/** The header card every inner page opens with: light sand panel, orange tag, olive title, orange base line. */
export function PageHero({
  tag,
  title,
  subtitle,
  children,
  className,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "panel-light mb-10 overflow-hidden rounded-lg border border-hairline border-b-4 border-b-orange bg-gradient-to-br from-sand via-alabaster to-olive/10 px-6 py-9 text-ink md:px-12 md:py-14",
        className,
      )}
    >
      {tag ? (
        <p className="mb-4 inline-block rounded-full bg-orange px-3 py-1 text-[0.76rem] font-medium tracking-[0.16em] text-olive-dark uppercase">
          {tag}
        </p>
      ) : null}
      <h1 className="max-w-3xl text-[length:var(--text-step-3)] font-semibold text-olive-dark">{title}</h1>
      {subtitle ? <p className="mt-4 max-w-2xl text-[length:var(--text-step-0)] text-ink-soft">{subtitle}</p> : null}
      {children}
    </header>
  );
}
