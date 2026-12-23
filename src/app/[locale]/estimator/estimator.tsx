"use client";

import { useEffect, useReducer, useState } from "react";
import { flushSync } from "react-dom";
import { useTranslations } from "next-intl";
import { computeEstimate, formatRange, type Selection } from "@/features/estimator/logic";
import { areaRange, breakdown, defaultSelection, milestones, tiers, units, type TierKey, type UnitKey } from "@/features/estimator/pricing";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/config/site";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";
import { AreaPlan } from "./area-plan";
import { CountingRange } from "./counting-range";
import { Proposal } from "./proposal";

/** The numbers count in round steps on their way, so the last digits do not flicker. */
const TOTAL_STEP = 1000;
const RATE_STEP = 10;

type Action =
  | { type: "unit"; value: UnitKey }
  | { type: "tier"; value: TierKey }
  | { type: "area"; value: number }
  | { type: "toggle"; key: "gypsum" | "door" | "smart" | "hvac" };

function reducer(state: Selection, action: Action): Selection {
  switch (action.type) {
    case "unit":
      return { ...state, unit: action.value };
    case "tier":
      return { ...state, tier: action.value };
    case "area":
      return { ...state, area: action.value };
    case "toggle":
      return { ...state, [action.key]: !state[action.key] };
  }
}

export function Estimator({ locale }: { locale: "ar" | "en" }) {
  const t = useTranslations();
  const [selection, dispatch] = useReducer(reducer, defaultSelection);
  const [clientName, setClientName] = useState("");
  const [issuedAt, setIssuedAt] = useState<Date | null>(null);

  // Stamp the proposal's date and number on every print, from the button or from Ctrl+P / the browser menu.
  // beforeprint is an external browser event, so subscribing to it is the one job this effect does.
  useEffect(() => {
    const stamp = () => flushSync(() => setIssuedAt(new Date()));
    window.addEventListener("beforeprint", stamp);
    return () => window.removeEventListener("beforeprint", stamp);
  }, []);

  const printProposal = () => {
    track("estimator_proposal", { tier: selection.tier, unit: selection.unit, area: selection.area, total_min: estimate.total.min, total_max: estimate.total.max });
    window.print();
  };
  const estimate = computeEstimate(selection);
  const unitKeys = Object.keys(units) as UnitKey[];
  const tierKeys = Object.keys(tiers) as TierKey[];

  const addonNames = {
    gypsum: { ar: "أسقف معلقة كناوف", en: "Gypsum Board Ceilings" },
    door: { ar: "باب مصفح تركي ونجارة", en: "Armored & Interior Doors" },
    smart: { ar: "أنظمة سمارت هوم", en: "Smart Home Automation" },
    hvac: { ar: "تجهيزات تكييف كونسيلد", en: "Concealed HVAC Prep" },
  } as const;
  const chosen = (Object.keys(addonNames) as (keyof typeof addonNames)[]).filter((key) => selection[key]).map((key) => addonNames[key][locale]);
  const addonsText = chosen.length ? chosen.join(locale === "ar" ? "، " : ", ") : locale === "ar" ? "بدون إضافات" : "Standard";
  const unitName = t(`est.unit_${selection.unit === "apartment" ? "apt" : selection.unit}`);
  const tierName = t(`tier.${selection.tier}_name`);
  const tierRate = formatRange(tiers[selection.tier], locale);
  const total = formatRange(estimate.total, locale);
  const perM2 = formatRange(estimate.ratePerM2, locale);
  const { min, max } = estimate.timeline;
  const message =
    locale === "ar"
      ? `مرحباً م. حسن لاشين،\nاستخدمت الحاسبة للحصول على تقدير أولي للميزانية. أرجو تحديد معاينة وإرسال عرض سعر مكتوب:\n\n• نوع الوحدة: ${unitName}\n• المساحة: ${selection.area} م²\n• الباقة (سعر استرشادي): ${tierName} (${tierRate} ج.م/م²)\n• البنود الإضافية: ${addonsText}\n• التكلفة التقديرية: ${total} جنيه مصري (${perM2} ج.م/م²)\n• مدة التنفيذ التقديرية: ${min}-${max} أسبوع\n\nشكراً لك!`
      : `Hello Eng. Hassan Lasheen,\nI used the estimator for an initial budget. Please arrange a site visit and send a written quotation:\n\n• Property type: ${unitName}\n• Area: ${selection.area} m²\n• Package (indicative rate): ${tierName} (${tierRate} EGP/m²)\n• Add-ons: ${addonsText}\n• Estimated cost: ${total} EGP (${perM2} EGP/m²)\n• Estimated timeline: ${min}-${max} weeks\n\nThank you!`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] print:block">
      <div className="space-y-8 print-hide">
        <fieldset>
          <legend className="text-[0.8rem] tracking-[0.16em] text-brass-ink uppercase">{t("est.unit_type_label")}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {unitKeys.map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => dispatch({ type: "unit", value: unit })}
                aria-pressed={selection.unit === unit}
                className={cn(
                  "rounded-sm border px-3 py-2.5 text-[0.85rem]",
                  selection.unit === unit ? "border-navy bg-navy text-alabaster" : "border-hairline text-ink-soft",
                )}
              >
                {t(`est.unit_${unit === "apartment" ? "apt" : unit}`)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[0.8rem] tracking-[0.16em] text-brass-ink uppercase">{t("est.area_label")}</legend>
          <div className="mt-3 flex items-center gap-4">
            <input
              type="range"
              min={areaRange.min}
              max={areaRange.max}
              step={areaRange.step}
              value={selection.area}
              onChange={(event) => dispatch({ type: "area", value: Number(event.target.value) })}
              className="w-full accent-navy"
              aria-label={t("est.area_label")}
            />
            <output className="min-w-20 rounded-xs border border-hairline px-2 py-1 text-center text-[0.85rem]">
              {selection.area} {t("est.m2")}
            </output>
          </div>
          <AreaPlan area={selection.area} label={`${selection.area} ${t("est.m2")}`} />
        </fieldset>

        <fieldset>
          <legend className="text-[0.8rem] tracking-[0.16em] text-brass-ink uppercase">{t("est.tier_label")}</legend>
          <div className="mt-3 grid gap-2">
            {tierKeys.map((tier) => (
              <label
                key={tier}
                className={cn(
                  "cursor-pointer rounded-sm border px-4 py-3",
                  selection.tier === tier ? "border-orange bg-orange/15" : "border-hairline",
                )}
              >
                <input
                  type="radio"
                  name="tier"
                  value={tier}
                  checked={selection.tier === tier}
                  onChange={() => {
                    dispatch({ type: "tier", value: tier });
                    track("estimator_tier", { tier });
                  }}
                  className="sr-only"
                />
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[0.92rem] font-medium">{t(`tier.${tier}_name`)}</span>
                  <span className="text-[0.78rem] text-ink-soft" dir="ltr">
                    {formatRange(tiers[tier], locale)} / {t("est.m2")}
                  </span>
                </span>
                <span className="mt-1 block text-[0.8rem] text-ink-soft">{t(`tier.${tier}_desc`)}</span>
              </label>
            ))}
          </div>
          <div className="mt-4 rounded-sm border border-hairline bg-sand/40 p-4" aria-live="polite">
            <p className="text-[0.78rem] tracking-[0.16em] text-brass-ink uppercase">{t("est.quotas_live_tag")}</p>
            <p className="mt-2 text-[0.82rem] font-medium">{t("est.includes_title")}</p>
            <ul className="mt-3 list-disc space-y-1 ps-5 text-[0.82rem] text-ink-soft">
              {(["f1", "f2", "f3", "f4"] as const).map((f) => (
                <li key={f}>{t(`tier.${selection.tier}_${f}`)}</li>
              ))}
            </ul>
            <p className="mt-3 text-[0.75rem] text-ink-soft">{t("est.excludes_note")}</p>
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[0.8rem] tracking-[0.16em] text-brass-ink uppercase">{t("est.addons_label")}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {([
              ["gypsum", "est.add_gypsum"],
              ["door", "est.add_door"],
              ["smart", "est.add_smart"],
              ["hvac", "est.add_hvac"],
            ] as const).map(([key, label]) => (
              <label key={key} className="flex cursor-pointer items-center gap-3 rounded-sm border border-hairline px-4 py-3 text-[0.88rem]">
                <input
                  type="checkbox"
                  checked={selection[key]}
                  onChange={() => dispatch({ type: "toggle", key })}
                  className="size-4 accent-navy"
                />
                {t(label)}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="print-hide h-fit rounded-md blueprint border-t-4 border-t-orange bg-navy-dark p-6 text-paper print:bg-transparent print:text-ink lg:sticky lg:top-24 print:border-0 print:p-0">
        <p className="text-[0.78rem] tracking-[0.16em] text-orange print:text-brass-ink uppercase">{t("est.summary_tag")}</p>
        <p className="mt-2 text-[0.85rem] text-paper/80 print:text-ink-soft">{t("est.summary_title")}</p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-xs bg-paper/10 px-2.5 py-1 text-[0.82rem] text-paper print:bg-transparent print:px-0 print:text-ink">
          <span className="text-paper/70 print:text-ink-soft">{t("est.selected_tier")}</span>
          <span className="font-medium">{t(`tier.${selection.tier}_name`)}</span>
          <span dir="ltr" className="text-paper/70 print:text-ink-soft">({tierRate} / {t("est.m2")})</span>
        </p>
        <p className="mt-4 text-[length:var(--text-step-2)] font-semibold text-orange print:text-navy">
          <CountingRange range={estimate.total} step={TOTAL_STEP} locale={locale} /> <span className="text-[0.9rem] font-normal text-paper/80 print:text-ink-soft">{t("est.currency")}</span>
        </p>
        <p className="mt-1 text-[0.85rem] text-paper/80 print:text-ink-soft">
          <CountingRange range={estimate.ratePerM2} step={RATE_STEP} locale={locale} /> {t("est.currency")} / {t("est.m2")}
        </p>

        <dl className="mt-5 space-y-2 border-t border-paper/20 print:border-hairline pt-4 text-[0.85rem]">
          <div className="flex justify-between"><dt>{t("est.b_materials")}</dt><dd dir="ltr">~{breakdown.materials * 100}%</dd></div>
          <div className="flex justify-between"><dt>{t("est.b_labor")}</dt><dd dir="ltr">~{breakdown.labor * 100}%</dd></div>
          <div className="flex justify-between"><dt>{t("est.b_supervision")}</dt><dd dir="ltr">~{breakdown.supervision * 100}%</dd></div>
        </dl>

        <dl className="mt-4 space-y-2 border-t border-paper/20 print:border-hairline pt-4 text-[0.85rem]">
          <div className="flex justify-between">
            <dt>{t("est.timeline_lbl")}</dt>
            <dd><span dir="ltr">{min}–{max}</span> {t("est.weeks")}</dd>
          </div>
          <div className="flex justify-between"><dt>{t("est.warranty_lbl")}</dt><dd>{t("est.warranty_val")}</dd></div>
        </dl>

        <div className="mt-4 border-t border-paper/20 print:border-hairline pt-4">
          <p className="text-[0.85rem] font-medium">{t("est.milestones_title")}</p>
          <ol className="mt-2 space-y-2 text-[0.85rem]">
            {milestones.map((percent, i) => (
              <li key={i} className="flex justify-between gap-3">
                <span>{t(i === 1 ? "est.m2_label" : `est.m${i + 1}`)}</span>
                <span dir="ltr">{percent}%</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-4 text-[0.75rem] text-paper/80 print:text-ink-soft">{t("est.disclaimer")}</p>

        <label className="mt-5 block text-[0.8rem] text-paper/80">
          {t("est.client_label")}
          <input
            type="text"
            value={clientName}
            onChange={(event) => setClientName(event.target.value)}
            placeholder={t("est.client_placeholder")}
            maxLength={60}
            autoComplete="name"
            className="mt-1.5 block w-full rounded-sm border border-paper/30 bg-paper/10 px-3 py-2 text-[0.9rem] text-paper placeholder:text-paper/50 focus-visible:outline-2 focus-visible:outline-orange"
          />
        </label>

        <div className="mt-3 flex flex-col gap-2">
          <a
            href={buildWhatsAppUrl(message)}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => track("estimator_whatsapp", { tier: selection.tier, total_min: estimate.total.min, total_max: estimate.total.max })}
            className="rounded-sm bg-orange px-4 py-3 text-center text-[0.9rem] font-medium text-navy-dark"
          >
            {t("est.cta_whatsapp")}
          </a>
          <button
            type="button"
            onClick={printProposal}
            className="rounded-sm border border-paper/40 px-4 py-3 text-[0.9rem] text-paper"
          >
            {t("est.cta_print")}
          </button>
          <Link
            href={`/${locale}/book`}
            onClick={() => track("book_call_open", { from: "estimator" })}
            className="rounded-sm border border-orange/60 px-4 py-3 text-center text-[0.9rem] text-orange"
          >
            {t("contact.book_call")}
          </Link>
        </div>
      </aside>
      <Proposal locale={locale} selection={selection} estimate={estimate} clientName={clientName} issuedAt={issuedAt} addons={addonsText} />
    </div>
  );
}
