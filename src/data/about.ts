import type { IconName } from "@/components/ui/Icon";

export type SkillGroup = { n: string; title: string; tags: string[] };

export const SKILLS: SkillGroup[] = [
  { n: "01", title: "WordPress", tags: ["Custom plugins & themes", "Elementor", "ACF", "Custom post types", "Shortcodes & widgets"] },
  { n: "02", title: "WooCommerce & LMS", tags: ["WooCommerce", "Payment gateways", "Subscriptions", "LearnDash", "Tutor LMS"] },
  { n: "03", title: "Laravel & PHP", tags: ["Laravel", "Eloquent", "REST APIs", "MySQL", "Postman"] },
  { n: "04", title: "Security", tags: ["Penetration testing", "SQLi & XSS review", "Hardening & 2FA", "Malware detection", "Incident response"] },
  { n: "05", title: "Servers & ops", tags: ["Linux", "cPanel", "DNS & Cloudflare", "SSL", "Git deployments"] },
  { n: "06", title: "Front end", tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Bootstrap"] },
];

export type Award = { n: string; date: string; title: string; text: string };

export const AWARDS: Award[] = [
  {
    n: "01",
    date: "Dec 2019",
    title: "Certificate of Merit & Scholarship",
    text: "Ranked in the top 3 of the first semester of my bachelor’s programme, and honoured at the scholarship ceremony at Army Public College of Management & Sciences, Rawalpindi.",
  },
  {
    n: "02",
    date: "2017",
    title: "PEEF Merit Scholarship",
    text: "Awarded the Punjab Educational Endowment Fund merit scholarship, with a certificate presented by the Chief Minister of Punjab for academic achievement.",
  },
  {
    n: "03",
    date: "2021",
    title: "NUML Open House, AI Showcase",
    text: "My project, a brain tumour detection system using deep neural networks, was selected as a standout showcase at NUML Open House 2021.",
  },
];

export type Principle = { icon: IconName; title: string; text: string; tags: string[] };

/** "How I work" panels under the intro. */
export const PRINCIPLES: Principle[] = [
  { icon: "layers", title: "Built to be edited", text: "Templates and fields your team can use without calling a developer.", tags: ["Templates", "Custom fields", "Handover"] },
  { icon: "db", title: "Nothing gets lost", text: "Data moves are scripted and checked, record by record.", tags: ["Scripted", "Checked", "Record by record"] },
  { icon: "shield", title: "Secure by default", text: "Hardening, 2FA and updates are part of the job, not an extra.", tags: ["Hardening", "2FA", "Updates"] },
  { icon: "clock", title: "Clear and on time", text: "Written updates, honest estimates and a reply within 24 hours.", tags: ["Written updates", "Estimates", "24h replies"] },
];

export type Stat = { label: string; value: string; small?: boolean };

export const ABOUT_STATS: Stat[] = [
  { label: "Years shipping", value: "5" },
  { label: "Companies", value: "5" },
  { label: "Live projects", value: "16" },
  { label: "Focus", value: "WP · Woo · EDD · Laravel", small: true },
];
