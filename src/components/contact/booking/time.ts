/* Date helpers for the booking scheduler (ported 1:1 from assets/pages.js).
   All availability is computed in Islamabad time (UTC+5, no DST); labels use the visitor's locale and time zone. */
import type { BookingHours } from "@/data/contact";

export type YMD = { y: number; m: number; d: number };

export const pad = (n: number) => String(n).padStart(2, "0");

/** Today's date in Islamabad. */
export const pktNow = ({ tzOffset: TZ }: BookingHours): YMD => {
  const d = new Date(Date.now() + TZ * 36e5);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() };
};

/** The UTC instant of an Islamabad wall-clock time. */
export const utcOf = (y: number, m: number, d: number, h: number, mi: number, { tzOffset: TZ }: BookingHours) =>
  new Date(Date.UTC(y, m, d, h - TZ, mi));

/** "YYYY-MM-DD" key of a day (month is 0-based). */
export const key = (y: number, m: number, d: number) => y + "-" + pad(m + 1) + "-" + pad(d);

export const parseKey = (k: string): YMD => {
  const [y, m, d] = k.split("-").map(Number);
  return { y, m: m - 1, d };
};

/** Last bookable day (UTC midnight). */
export const lastDayOf = (today: YMD, { aheadDays: AHEAD }: BookingHours) => new Date(Date.UTC(today.y, today.m, today.d + AHEAD));

/** Start times on a day for a meeting of `dur` minutes, every 30 minutes, at least `leadHours` hours from now. */
export const slotsFor = (y: number, m: number, d: number, dur: number, hours: BookingHours): Date[] => {
  const { open: OPEN, close: CLOSE, leadHours: LEAD_H } = hours;
  const out: Date[] = [];
  const now = Date.now() + LEAD_H * 36e5;
  for (let mins = OPEN * 60; mins + dur <= CLOSE * 60; mins += 30) {
    const t = utcOf(y, m, d, Math.floor(mins / 60), mins % 60, hours);
    if (t.getTime() > now) out.push(t);
  }
  return out;
};

/** A weekday inside the booking window that still has at least one free slot. */
export const dayOpen = (y: number, m: number, d: number, dur: number, today: YMD, hours: BookingHours): boolean => {
  const wd = new Date(Date.UTC(y, m, d)).getUTCDay();
  if (wd === 0 || wd === 6) return false;
  const t = Date.UTC(y, m, d);
  if (t < Date.UTC(today.y, today.m, today.d) || t > lastDayOf(today, hours).getTime()) return false;
  return slotsFor(y, m, d, dur, hours).length > 0;
};

/** "HH:MM" in Islamabad time. */
export const pktTime = (t: Date, { tzOffset: TZ }: BookingHours) => {
  const pk = new Date(t.getTime() + TZ * 36e5);
  return pad(pk.getUTCHours()) + ":" + pad(pk.getUTCMinutes());
};

/* Formatters in the visitor's locale (only used on the client, after the visitor interacts). */
export const fmtLocal = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
export const fmtDay = new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long" });
export const fmtMonth = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" });

/** Visitor's IANA time zone. */
export const visitorTZ = () => Intl.DateTimeFormat().resolvedOptions().timeZone || "your time";

/** "Tuesday 14 January, 3:30 pm" for an ISO instant ("" when none). */
export const whenLabel = (iso: string | null) => {
  if (!iso) return "";
  const t = new Date(iso);
  return fmtDay.format(t) + ", " + fmtLocal.format(t);
};

export type IcsInput = { start_utc: string; duration_min: number; type: string; format: string };

/** Calendar file for the requested meeting. */
export const ics = (p: IcsInput) => {
  const s = new Date(p.start_utc),
    e = new Date(s.getTime() + p.duration_min * 6e4),
    f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sajjad Ahmad//Booking//EN",
    "BEGIN:VEVENT",
    "UID:" + Date.now() + "@sajjad-portfolio",
    "DTSTAMP:" + f(new Date()),
    "DTSTART:" + f(s),
    "DTEND:" + f(e),
    "SUMMARY:" + p.type + " with Sajjad Ahmad",
    "DESCRIPTION:Requested via the portfolio. Format: " + p.format + ". Waiting for confirmation by email.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
};
