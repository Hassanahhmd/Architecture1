import { cn } from "@/lib/cn";

export function Section({
  id,
  children,
  className,
  tone = "alabaster",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "alabaster" | "paper" | "sand" | "navy" | "night";
}) {
  const tones = { alabaster: "bg-alabaster", paper: "bg-paper", sand: "bg-sand", navy: "blueprint bg-navy-dark text-paper", night: "bg-night text-paper" } as const;
  return (
    <section id={id} className={cn("scroll-mt-24 overflow-x-clip px-5 py-16 md:px-10 md:py-24", tones[tone], className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  align = "start",
  dark = false,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  dark?: boolean;
}) {
  return (
    <header className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {tag ? (
        <p
          className={cn(
            "mb-4 inline-block rounded-full border px-3 py-1 text-[0.76rem] tracking-[0.16em] uppercase",
            dark ? "border-orange bg-orange font-medium text-navy-dark" : "border-orange/40 bg-orange/15 text-brass-ink",
          )}
        >
          {tag}
        </p>
      ) : null}
      <h2 className={cn("text-[length:var(--text-step-3)] font-semibold", dark ? "text-paper" : "text-ink")}>{title}</h2>
      {subtitle ? <p className={cn("mt-4 text-[length:var(--text-step-0)]", dark ? "text-paper/85" : "text-ink-soft")}>{subtitle}</p> : null}
    </header>
  );
}
