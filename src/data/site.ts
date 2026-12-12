/* Site structure for the shell. The site-wide facts (SiteInfo) come from the "site" setting: getSetting("site"). */

export type SiteInfo = {
  name: string;
  role: string;
  city: string;
  timeZone: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  resumePdf: string;
};

export type NavItem = { href: string; label: string; num: string };

/** Primary navigation (header + menu). The certifications page is intentionally not listed. */
export const NAV: NavItem[] = [
  { href: "/work", label: "Work", num: "01" },
  { href: "/services", label: "Services", num: "02" },
  { href: "/about", label: "About", num: "03" },
  { href: "/resume", label: "Résumé", num: "04" },
  { href: "/contact", label: "Contact", num: "05" },
];
