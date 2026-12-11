/* Site-wide facts used by the header, menu, footer and CTA. */

export const SITE = {
  name: "Sajjad Ahmad",
  role: "WordPress & Laravel developer",
  city: "Islamabad, PK",
  timeZone: "Asia/Karachi",
  email: "sajjadahmadwaseer@gmail.com",
  phone: "+92 343 5252754",
  whatsapp: "https://wa.me/923435252754",
  linkedin: "https://www.linkedin.com/in/sajjad-ahmad754",
  resumePdf: "/Sajjad_Ahmad_Resume.pdf",
} as const;

export type NavItem = { href: string; label: string; num: string };

/** Primary navigation (header + menu). The certifications page is intentionally not listed. */
export const NAV: NavItem[] = [
  { href: "/work", label: "Work", num: "01" },
  { href: "/services", label: "Services", num: "02" },
  { href: "/about", label: "About", num: "03" },
  { href: "/resume", label: "Résumé", num: "04" },
  { href: "/contact", label: "Contact", num: "05" },
];
