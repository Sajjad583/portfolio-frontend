/* Menu, social and footer link data for the shared shell (header, menu, footer). */
import { SITE } from "@/data/site";

export type ShellLink = {
  label: string;
  href: string;
  /** Opens in a new tab (target="_blank" rel="noopener"). */
  newTab?: boolean;
};

export type SocialLink = ShellLink & { icon: "mail" | "whatsapp" | "linkedin" };

/** Header ".soc" icons (also shown in the menu top bar ".mns"). */
export const SOCIAL: SocialLink[] = [
  { label: "Email", href: `mailto:${SITE.email}`, icon: "mail" },
  { label: "WhatsApp", href: SITE.whatsapp, icon: "whatsapp", newTab: true },
  { label: "LinkedIn", href: SITE.linkedin, icon: "linkedin", newTab: true },
];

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

export const MENU_ROWS: MenuRow[] = [
  { label: "Home", href: "/", side: "L", caption: [SITE.role, SITE.city] },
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
        { label: "LinkedIn profile", href: SITE.linkedin, newTab: true },
      ],
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    side: "R",
    groups: [
      [
        { label: "Email", href: `mailto:${SITE.email}` },
        { label: "WhatsApp", href: SITE.whatsapp, newTab: true },
        { label: "LinkedIn", href: SITE.linkedin, newTab: true },
        { label: SITE.phone, href: `tel:${SITE.phone.replace(/\s+/g, "")}` },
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
export const FOOTER_CONNECT: ShellLink[] = [
  { label: "Email", href: `mailto:${SITE.email}` },
  { label: "WhatsApp", href: SITE.whatsapp },
  { label: "LinkedIn", href: SITE.linkedin },
];

/** Islamabad map centre used by the footer map. */
export const MAP_CENTER: [number, number] = [33.6844, 73.0479];
