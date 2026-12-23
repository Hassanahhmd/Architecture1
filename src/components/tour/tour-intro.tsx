import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section";

/** What the newest tour is, beside its film. The buttons under it differ between the home page and /tour. */
export function TourIntro({ children }: { children: React.ReactNode }) {
  const t = useTranslations("tour");
  return (
    <div>
      <SectionHeading tag={t("home_tag")} title={t("home_title")} subtitle={t("home_text")} dark />
      <ul className="-mt-4 mb-7 flex flex-wrap gap-2 text-[0.85rem] text-paper/90">
        {(["rooms", "finishes", "light"] as const).map((fact) => (
          <li key={fact} className="rounded-full border border-paper/25 px-3 py-1">
            {t(`home_${fact}`)}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">{children}</div>
      <p className="mt-4 max-w-xl text-[0.8rem] text-paper/75">{t("home_note")}</p>
    </div>
  );
}
