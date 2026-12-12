/* Contact page types and the booking endpoint. The content itself comes from the backend (src/lib/content.ts): the
   collections contactChannels, meetingTypes, meetingFormats, projectTypes and budgets, the "contact" setting (booking,
   steps) and heroes.contact. */
import type { IconName } from "@/components/ui/Icon";

export type ContactChannel = {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export type MeetingType = { name: string; minutes: number; description: string };

/** Budget options. Only the first has an explicit (empty) value; the others use their label, like a plain <option>. */
export type Budget = { label: string; value?: string };

/** Booking settings (the "contact" setting's `booking` value). */
export type BookingSettings = {
  /** Requests are handed to the visitor's email app addressed here. */
  to: string;
  /** WhatsApp number for the follow-up link. */
  wa: string;
  /** Islamabad, UTC+5, no daylight saving. */
  tzOffset: number;
  /** Working window in Islamabad time (hours). */
  open: number;
  close: number;
  /** How many days ahead can be booked. */
  aheadDays: number;
  /** Minimum notice in hours. */
  leadHours: number;
};

/** The calendar part of the booking settings (used by the date helpers in components/contact/booking/time.ts). */
export type BookingHours = Pick<BookingSettings, "tzOffset" | "open" | "close" | "aheadDays" | "leadHours">;

/**
 * POST endpoint for requests, built from NEXT_PUBLIC_API_URL (inlined at build). Empty: no network call, the email
 * app is used instead (same as the static site). A failed POST (400, 429, network error…) also falls back to email.
 */
export const BOOKING_ENDPOINT: string = process.env.NEXT_PUBLIC_API_URL
  ? process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, "") + "/api/contact"
  : "";
