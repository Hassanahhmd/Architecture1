import { useTranslations } from "next-intl";
import { site } from "@/config/site";
import { formatEGP, type Estimate, type Selection } from "@/features/estimator/logic";
import { tiers } from "@/features/estimator/pricing";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The printable preliminary proposal. Hidden on screen; "Download proposal (PDF)" prints it,
 * and the browser's "Save as PDF" turns it into the file the client keeps.
 */
export function Proposal({
  locale,
  selection,
  estimate,
  clientName,
  issuedAt,
  addons,
}: {
  locale: "ar" | "en";
  selection: Selection;
  estimate: Estimate;
  clientName: string;
  issuedAt: Date | null;
  addons: string;
}) {
  const t = useTranslations();
  const money = (value: number) => `${formatEGP(value, locale)} ${t("est.currency")}`;
  // Only stamped once printing starts (estimator.tsx), so the server HTML never carries a date.
  const pad = (value: number) => String(value).padStart(2, "0");
  const number = issuedAt
    ? `HA-${issuedAt.getFullYear()}${pad(issuedAt.getMonth() + 1)}${pad(issuedAt.getDate())}-${pad(issuedAt.getHours())}${pad(issuedAt.getMinutes())}`
    : "";
  const dateText = issuedAt
    ? new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long" }).format(issuedAt)
    : "";
  const unitName = t(`est.unit_${selection.unit === "apartment" ? "apt" : selection.unit}`);

  const rows: [string, string][] = [
    [t("est.p_property"), unitName],
    [t("est.p_area"), `${selection.area} ${t("est.m2")}`],
    [t("est.p_package"), `${t(`tier.${selection.tier}_name`)} (${money(tiers[selection.tier].rate)} / ${t("est.m2")})`],
    [t("est.p_addons"), addons],
    [t("est.timeline_lbl"), `${estimate.timeline.min}–${estimate.timeline.max} ${t("est.weeks")}`],
    [t("est.warranty_lbl"), t("est.warranty_val")],
  ];

  return (
    <section aria-hidden className="proposal hidden text-[10.5pt] text-ink print:block">
      <div className="flex items-start justify-between border-b-2 border-olive pb-4">
        <div className="flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-sm bg-olive font-display text-[20pt] text-alabaster">HA</span>
          <div>
            <p className="font-display text-[15pt] font-semibold">{site.name[locale]}</p>
            <p className="text-[9pt] text-ink-soft">{site.role[locale]}</p>
          </div>
        </div>
        <div className="text-end text-[9pt]">
          <p className="font-display text-[14pt] font-semibold text-olive">{t("est.p_title")}</p>
          {issuedAt ? (
            <>
              <p>{t("est.p_no")}: <span dir="ltr">{number}</span></p>
              <p>{t("est.p_date")}: {dateText}</p>
            </>
          ) : null}
        </div>
      </div>

      <p className="mt-4">
        <span className="text-ink-soft">{t("est.p_client")}: </span>
        <strong>{clientName.trim() || t("est.p_client_blank")}</strong>
      </p>

      <h2 className="mt-5 font-display text-[12pt] font-semibold text-olive">{t("est.p_scope")}</h2>
      <table className="mt-2 w-full border-collapse">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-b border-hairline">
              <th scope="row" className="w-1/3 py-1.5 pe-4 text-start font-normal text-ink-soft">{label}</th>
              <td className="py-1.5">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-5 flex items-center justify-between rounded-sm border-2 border-orange px-4 py-3">
        <span className="font-display text-[12pt]">{t("est.p_total")}</span>
        <span className="text-[16pt] font-semibold" dir="ltr">{money(estimate.total)}</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-6">
        <div>
          <h2 className="font-display text-[12pt] font-semibold text-olive">{t("est.p_breakdown")}</h2>
          <table className="mt-2 w-full border-collapse">
            <tbody>
              {([
                [t("est.b_materials"), estimate.breakdown.materials],
                [t("est.b_labor"), estimate.breakdown.labor],
                [t("est.b_supervision"), estimate.breakdown.supervision],
              ] as const).map(([label, value]) => (
                <tr key={label} className="border-b border-hairline">
                  <th scope="row" className="py-1.5 text-start font-normal">{label}</th>
                  <td className="py-1.5 text-end" dir="ltr">{money(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="font-display text-[12pt] font-semibold text-olive">{t("est.milestones_title")}</h2>
          <table className="mt-2 w-full border-collapse">
            <tbody>
              {estimate.milestones.map((m, i) => (
                <tr key={i} className="border-b border-hairline">
                  <th scope="row" className="py-1.5 text-start font-normal">
                    <span dir="ltr" className="me-2 text-ink-soft">{m.percent}%</span>
                    {t(i === 1 ? "est.m2_label" : `est.m${i + 1}`)}
                  </th>
                  <td className="py-1.5 text-end" dir="ltr">{money(m.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4"><span className="text-ink-soft">{t("est.gift_box_title")} </span>{t(`tier.${selection.tier}_gift`)}</p>

      <div className="mt-6 flex items-center gap-5 border-t-2 border-olive pt-4">
        {/* eslint-disable-next-line @next/next/no-img-element -- print-only static SVG, next/image adds nothing here */}
        <img src={`${basePath}/qr-whatsapp.svg`} alt="" width={96} height={96} className="size-24" />
        <div className="text-[9pt]">
          <p className="font-medium">{t("est.p_contact")}</p>
          <p dir="ltr" className="text-start">{site.phoneDisplay} · {site.email}</p>
          <p className="mt-2 text-ink-soft">{t("est.disclaimer")}</p>
        </div>
      </div>
    </section>
  );
}
