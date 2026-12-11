/* Contact page content and booking settings (ported from build-pages.js and assets/pages.js). */
import type { IconName } from "@/components/ui/Icon";

export const CONTACT_HERO = {
  kicker: "Index",
  label: "Book a call",
  title: "Contact",
  chips: ["Reply within 24 hours", "Islamabad · GMT+5"] as [string, string],
  lead: "Pick a time that suits you, or reach me directly. Either way you will hear back within 24 hours.",
  band: ["Pick a meeting", "Choose a time", "Share the details", "Get a confirmation"],
};

export type ContactChannel = {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  { icon: "mail", label: "Email", value: "sajjadahmadwaseer@gmail.com", href: "mailto:sajjadahmadwaseer@gmail.com" },
  { icon: "chat", label: "WhatsApp", value: "+92 343 5252754", href: "https://wa.me/923435252754", external: true },
  { icon: "li", label: "LinkedIn", value: "sajjad-ahmad754", href: "https://www.linkedin.com/in/sajjad-ahmad754", external: true },
  { icon: "ph", label: "Phone", value: "Call during PKT hours", href: "tel:+923435252754" },
];

export type MeetingType = { name: string; minutes: number; description: string };

export const MEETING_TYPES: MeetingType[] = [
  { name: "Intro call", minutes: 15, description: "A quick chat about your project and whether I am the right fit." },
  { name: "Project scoping", minutes: 30, description: "Walk through scope, timeline and budget for a new build or migration." },
  { name: "Technical consult", minutes: 45, description: "Code review, security check or planning for a tricky integration." },
];

export const MEETING_FORMATS = ["Google Meet", "Zoom", "WhatsApp call"] as const;

export const PROJECT_TYPES = [
  "WordPress build",
  "Plugin or WooCommerce",
  "Migration",
  "Security or Laravel",
  "Something else",
] as const;

/** Budget options. Only the first has an explicit (empty) value; the others use their label, like a plain <option>. */
export const BUDGETS: { label: string; value?: string }[] = [
  { label: "Not sure yet", value: "" },
  { label: "Under $1,000" },
  { label: "$1,000 – $3,000" },
  { label: "$3,000 – $8,000" },
  { label: "$8,000+" },
];

export const BOOKING_STEPS = ["Meeting", "Date & time", "Details", "Confirm"];

export const BOOKING = {
  /** Requests are handed to the visitor's email app addressed here. */
  to: "sajjadahmadwaseer@gmail.com",
  /** WhatsApp number for the follow-up link. */
  wa: "923435252754",
  /**
   * POST endpoint for requests, built from NEXT_PUBLIC_API_URL (inlined at build). Empty: no network call, the email
   * app is used instead (same as the static site). A failed POST (400, 429, network error…) also falls back to email.
   */
  endpoint: process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, "") + "/api/contact" : "",
  /** Islamabad, UTC+5, no daylight saving. */
  tzOffset: 5,
  /** Working window in Islamabad time (hours). */
  open: 10,
  close: 20,
  /** How many days ahead can be booked. */
  aheadDays: 42,
  /** Minimum notice in hours. */
  leadHours: 12,
} as const;
