/* Menu, social and footer link data for the shared shell (header, menu, footer). */
import type { SiteInfo } from "@/data/site";

export type ShellLink = {
  label: string;
  href: string;
  /** Opens in a new tab (target="_blank" rel="noopener"). */
  newTab?: boolean;
};

export type SocialLink = ShellLink & { icon: "mail" | "whatsapp" | "linkedin" };

/* Header ".soc" icons (also shown in the menu top bar ".mns") come from the "socialLinks" collection. */

export type MenuLink = ShellLink & {
  /** "All projects" style link (class "mka" with an arrow). */
  all?: boolean;
};

export type MenuRow = {
  label: string;
  href: string;
  /** Column side in the menu grid ("L" or "R"). */
  side: "L" | "R";
  /** Two-line caption (".mc"), used by the Home row. */
  caption?: [string, string];
  /** Link lists (".mk"); the second list gets ".mk2". */
  groups?: MenuLink[][];
};

/** Menu rows: page structure is fixed here; the Home caption and contact links come from the site settings. */
export const menuRows = (site: SiteInfo): MenuRow[] => [
  { label: "Home", href: "/", side: "L", caption: [site.role, site.city] },
  {
    label: "Work",
    href: "/work",
    side: "L",
    groups: [
      [
        { label: "Cultured Magazine", href: "/work#cultured-magazine" },
        { label: "Shop the Look Pro", href: "/work#shop-the-look-pro" },
        { label: "JET The Agency", href: "/work#jet-the-agency" },
        { label: "All projects", href: "/work", all: true },
      ],
      [
        { label: "Sales Countdown Timer", href: "/work#sales-countdown-timer" },
        { label: "Guest Address Thank You", href: "/work#guest-address-thank-you" },
        { label: "BizCode Tech", href: "/work#bizcode-tech" },
        { label: "Street Soccer", href: "/work#street-soccer" },
      ],
    ],
  },
  {
    label: "Services",
    href: "/services",
    side: "L",
    groups: [
      [
        { label: "WordPress builds", href: "/services#wordpress" },
        { label: "Plugins & WooCommerce", href: "/services#plugins" },
        { label: "Migrations", href: "/services#migrations" },
        { label: "Security & Laravel", href: "/services#security" },
      ],
    ],
  },
  {
    label: "About",
    href: "/about",
    side: "R",
    groups: [
      [
        { label: "About me", href: "/about" },
        { label: "Skills", href: "/about#skills" },
        { label: "Experience", href: "/about#experience" },
      ],
    ],
  },
  {
    label: "Résumé",
    href: "/resume",
    side: "R",
    groups: [
      [
        { label: "View résumé", href: "/resume" },
        { label: "LinkedIn profile", href: site.linkedin, newTab: true },
      ],
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    side: "R",
    groups: [
      [
        { label: "Email", href: `mailto:${site.email}` },
        { label: "WhatsApp", href: site.whatsapp, newTab: true },
        { label: "LinkedIn", href: site.linkedin, newTab: true },
        { label: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
      ],
    ],
  },
];

/** Footer "Navigate" column. */
export const FOOTER_NAV: ShellLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/about#experience" },
  { label: "Skills", href: "/about#skills" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

/** Footer "Connect" column (same tab, as in the original). */
export const footerConnect = (site: SiteInfo): ShellLink[] => [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "WhatsApp", href: site.whatsapp },
  { label: "LinkedIn", href: site.linkedin },
];

/** Islamabad map centre used by the footer map. */
export const MAP_CENTER: [number, number] = [33.6844, 73.0479];
