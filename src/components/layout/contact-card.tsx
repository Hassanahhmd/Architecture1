import type { LucideIcon } from "lucide-react";

const box = "flex items-center gap-4 rounded-md border border-paper/15 bg-paper/5 px-4 py-3.5";

/** One way to get in touch, for the night band that closes a page. With `href` the whole card is the link. */
export function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  external,
  ltr,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  /** phone numbers and addresses keep their direction in Arabic */
  ltr?: boolean;
}) {
  const content = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange/15 text-orange">
        <Icon size={18} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.8rem] text-paper/70">{label}</span>
        <span className="block font-medium break-words text-paper">{ltr ? <bdi dir="ltr">{value}</bdi> : value}</span>
      </span>
    </>
  );
  if (!href) return <div className={box}>{content}</div>;
  return (
    <a
      href={href}
      className={`${box} transition-colors duration-200 hover:border-orange/70 hover:bg-paper/10`}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {content}
    </a>
  );
}
