"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { buildWhatsAppUrl, site } from "@/config/site";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";

const CAIRO = "Africa/Cairo";
const noop = () => () => {};

/** Today's date in Cairo as YYYY-MM-DD. Read on the client only, so the static HTML never holds a stale date. */
function cairoToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: CAIRO }).format(new Date());
}

/** The next bookable days (working days from config/site.ts), starting tomorrow. */
function upcomingDays(todayIso: string) {
  const days: Date[] = [];
  const cursor = new Date(`${todayIso}T12:00:00Z`);
  while (days.length < site.booking.daysAhead) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if ((site.booking.weekdays as readonly number[]).includes(cursor.getUTCDay())) days.push(new Date(cursor));
  }
  return days;
}

type Status = "idle" | "sending" | "sent" | "error";

/** A 15-minute call request: pick a day and a time; the request reaches the owner's Telegram through the Worker.
 *  If that fails, the same request opens in WhatsApp instead. */
export function BookingForm({ locale }: { locale: "ar" | "en" }) {
  const t = useTranslations("book");
  const today = useSyncExternalStore(noop, cairoToday, () => null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const dayLabel = (date: Date, style: "short" | "long") =>
    new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
      timeZone: "UTC",
      weekday: style,
      day: "numeric",
      month: style === "long" ? "long" : "short",
    }).format(date);
  const slotLabel = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
      new Date(Date.UTC(2000, 0, 1, h, m)),
    );
  };

  const days = today ? upcomingDays(today) : [];
  const chosenDay = days.find((d) => d.toISOString().slice(0, 10) === day) ?? null;
  const ready = Boolean(chosenDay && slot && name.trim().length >= 2 && phone.replace(/\D/g, "").length >= 8);

  const message =
    chosenDay && slot
      ? locale === "ar"
        ? `مرحباً م. حسن،\nأرغب في حجز مكالمة استشارية 15 دقيقة:\n\n• الاسم: ${name.trim()}\n• الموبايل: ${phone.trim()}\n• اليوم: ${dayLabel(chosenDay, "long")}\n• الميعاد: ${slotLabel(slot)} (بتوقيت القاهرة)${topic.trim() ? `\n• الموضوع: ${topic.trim()}` : ""}\n\nبرجاء تأكيد الميعاد. شكراً!`
        : `Hello Eng. Hassan,\nI would like to book a 15-minute consultation call:\n\n• Name: ${name.trim()}\n• Mobile: ${phone.trim()}\n• Day: ${dayLabel(chosenDay, "long")}\n• Time: ${slotLabel(slot)} (Cairo time)${topic.trim() ? `\n• Topic: ${topic.trim()}` : ""}\n\nPlease confirm the slot. Thank you!`
      : "";

  async function submit() {
    if (!ready || status === "sending" || !chosenDay || !slot) return;
    setStatus("sending");
    track("book_call", { day: day ?? "", slot });
    try {
      const res = await fetch(site.booking.endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), topic: topic.trim(), day, slot, locale }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const chip = (active: boolean) =>
    cn(
      "rounded-sm border px-3 py-2.5 text-[0.85rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
      active ? "border-navy bg-navy text-alabaster" : "border-hairline bg-paper text-ink hover:border-navy",
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-8">
        <fieldset>
          <legend className="text-[0.8rem] tracking-[0.16em] text-brass-ink uppercase">{t("day")}</legend>
          {today ? (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {days.map((date) => {
                const iso = date.toISOString().slice(0, 10);
                return (
                  <button key={iso} type="button" aria-pressed={day === iso} onClick={() => setDay(iso)} className={chip(day === iso)}>
                    {dayLabel(date, "short")}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-3 text-[0.85rem] text-ink-soft">{t("loading")}</p>
          )}
        </fieldset>

        <fieldset>
          <legend className="text-[0.8rem] tracking-[0.16em] text-brass-ink uppercase">{t("time")}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {site.booking.slots.map((time) => (
              <button key={time} type="button" aria-pressed={slot === time} onClick={() => setSlot(time)} className={chip(slot === time)}>
                <span dir="ltr">{slotLabel(time)}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-[0.78rem] text-ink-soft">{t("timezone")}</p>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[0.85rem] text-ink">
            {t("name")}
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={60}
              autoComplete="name"
              required
              className="mt-1.5 block w-full rounded-sm border border-hairline bg-paper px-3 py-2.5 text-[0.9rem] focus-visible:outline-2 focus-visible:outline-navy"
            />
          </label>
          <label className="block text-[0.85rem] text-ink">
            {t("phone")}
            <input
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              maxLength={20}
              autoComplete="tel"
              inputMode="tel"
              required
              placeholder="01xxxxxxxxx"
              className="mt-1.5 block w-full rounded-sm border border-hairline bg-paper px-3 py-2.5 text-[0.9rem] focus-visible:outline-2 focus-visible:outline-navy"
            />
          </label>
          <label className="block text-[0.85rem] text-ink sm:col-span-2">
            {t("topic")}
            <input
              type="text"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              maxLength={120}
              placeholder={t("topic_placeholder")}
              className="mt-1.5 block w-full rounded-sm border border-hairline bg-paper px-3 py-2.5 text-[0.9rem] focus-visible:outline-2 focus-visible:outline-navy"
            />
          </label>
        </div>
      </div>

      <aside className="h-fit rounded-md blueprint border-t-4 border-t-orange bg-navy-dark p-6 text-paper lg:sticky lg:top-24">
        <CalendarCheck className="size-8 text-orange" aria-hidden />
        <p className="mt-3 font-display text-[1.4rem]">{t("summary")}</p>
        <dl className="mt-4 space-y-2 text-[0.88rem]">
          <div className="flex justify-between gap-3"><dt className="text-paper/70">{t("day")}</dt><dd>{chosenDay ? dayLabel(chosenDay, "long") : "—"}</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-paper/70">{t("time")}</dt><dd dir="ltr">{slot ? slotLabel(slot) : "—"}</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-paper/70">{t("length")}</dt><dd>{t("length_value")}</dd></div>
        </dl>
        {status === "sent" ? (
          <div role="status" className="mt-6 rounded-sm border border-paper/25 px-4 py-3 text-[0.88rem]">
            <p className="flex items-center gap-2 font-medium text-orange">
              <CheckCircle2 size={18} aria-hidden />
              {t("sent_title")}
            </p>
            <p className="mt-1.5 text-paper/80">{t("sent_body")}</p>
          </div>
        ) : status === "error" ? (
          <div role="alert" className="mt-6 space-y-3 text-[0.85rem]">
            <p className="text-paper/85">{t("error")}</p>
            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => track("book_call_whatsapp", { day: day ?? "", slot: slot ?? "" })}
              className="flex items-center justify-center gap-2 rounded-sm bg-orange px-4 py-3 text-[0.92rem] font-medium text-navy-dark"
            >
              <MessageCircle size={18} aria-hidden />
              {t("send_whatsapp")}
            </a>
          </div>
        ) : ready ? (
          <button
            type="button"
            onClick={submit}
            disabled={status === "sending"}
            aria-busy={status === "sending"}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-orange px-4 py-3 text-[0.92rem] font-medium text-navy-dark transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper disabled:opacity-70"
          >
            <CalendarCheck size={18} aria-hidden />
            {status === "sending" ? t("sending") : t("send")}
          </button>
        ) : (
          <p className="mt-6 rounded-sm border border-paper/25 px-4 py-3 text-center text-[0.85rem] text-paper/75">{t("pick")}</p>
        )}
        <p className="mt-3 text-[0.75rem] text-paper/70">{t("note")}</p>
      </aside>
    </div>
  );
}
