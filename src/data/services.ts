/* Content of the Services page. */
import type { IconName } from "@/components/ui/Icon";

/** "Next step" call to action used when a service has no related case study. */
export type ServiceCta = {
  /** Icon shown when the service also has no image */
  icon: IconName;
  title: string;
  note: string;
};

export type Service = {
  /** Anchor id (other pages link to /services#id) */
  id: string;
  /** Display number, e.g. "01" */
  n: string;
  title: string;
  lead: string;
  /** "What you get" list */
  get: string[];
  tags: string[];
  /** Slug of the related project in PROJECTS (case study card), or null */
  related: string | null;
  /** Next-step card when there is no related project */
  cta?: ServiceCta;
  /** Picture for the next-step card: [file in /images, alt] */
  image?: [string, string];
};

export const SERVICES: Service[] = [
  {
    id: "wordpress",
    n: "01",
    title: "WordPress builds",
    lead: "Custom themes and Elementor sites, built so your team can edit them without breaking anything.",
    get: [
      "A custom theme or Elementor build, designed around your content",
      "ACF fields and custom post types so content lives in the right place",
      "Templates your editors can use without touching code",
      "Speed, SEO basics and accessibility checked before launch",
      "A short handover so your team knows how to update it",
    ],
    tags: ["Custom themes", "Elementor", "ACF", "Custom post types"],
    related: "jet-the-agency",
  },
  {
    id: "plugins",
    n: "02",
    title: "Plugins & WooCommerce",
    lead: "Custom plugins, booking and rental flows, and payment or API integrations for real stores.",
    get: [
      "Custom plugins that do one job well and survive updates",
      "WooCommerce product, cart and checkout changes",
      "Booking and rental flows",
      "Payment gateway and third-party API integrations",
      "Plugins ready for the WooCommerce Marketplace",
    ],
    tags: ["Custom plugins", "WooCommerce", "Bookings", "Payment gateways"],
    related: "shop-the-look-pro",
  },
  {
    id: "migrations",
    n: "03",
    title: "Migrations",
    lead: "Content, legacy data, users, memberships and subscriptions moved to WordPress, checked for accuracy.",
    get: [
      "An audit of what exists and where it has to go",
      "Scripts that move articles, media, users and members",
      "Memberships and subscriptions carried over intact",
      "Redirects so old links and search rankings keep working",
      "Record-by-record checks before the switch",
    ],
    tags: ["Legacy data", "Memberships", "Subscriptions", "Zero data loss"],
    related: "cultured-magazine",
  },
  {
    id: "security",
    n: "04",
    title: "Security",
    lead: "Penetration tests with clear reports, hardening, 2FA and malware removal for WordPress sites.",
    get: [
      "Penetration tests with a plain-language report",
      "Hardening, 2FA and access reviews",
      "Malware clean-up and recovery",
      "Security plugin and firewall setup",
      "Ongoing updates and monitoring if you need them",
    ],
    tags: ["Pen testing", "Hardening", "2FA", "Malware removal"],
    related: null,
    cta: { icon: "shield", title: "Book a security review", note: "Plain-language report · fixes prioritised" },
    image: ["12-security.jpeg", "A sealed safe on a desk, for web security"],
  },
  {
    id: "laravel",
    n: "05",
    title: "Laravel & APIs",
    lead: "Laravel REST APIs, back-office tools and integrations that sit beside your WordPress or WooCommerce site.",
    get: [
      "REST APIs designed, documented and versioned",
      "Admin panels and back-office tools for your team",
      "Payment, CRM and third-party integrations",
      "Data flowing cleanly between Laravel and WordPress or WooCommerce",
      "Tests and a clear handover so others can extend it",
    ],
    tags: ["Laravel", "REST APIs", "Back-office tools", "Integrations"],
    related: null,
    cta: { icon: "code", title: "Plan your API", note: "Scope · endpoints · timeline" },
    image: ["11-laravel-apis.jpeg", "Connected modules, for Laravel APIs and integrations"],
  },
  {
    id: "debugging",
    n: "06",
    title: "Debugging & fixes",
    lead: "White screens, broken layouts, plugin conflicts and PHP errors found, fixed and explained.",
    get: [
      "Error logs and debug output read to find the real cause",
      "Plugin and theme conflicts isolated on a staging copy",
      "PHP, JavaScript and database errors fixed",
      "Checkout, form and email problems traced end to end",
      "A short note on what broke and how to avoid it next time",
    ],
    tags: ["White screens", "Plugin conflicts", "PHP errors", "Staging fixes"],
    related: null,
    cta: { icon: "bug", title: "Report a bug", note: "Send the error · reply within 24 hours" },
    image: ["10-debugging-fixes.jpeg", "An open mechanism under inspection, for debugging"],
  },
  {
    id: "speed",
    n: "07",
    title: "Speed optimization",
    lead: "Slow WordPress and WooCommerce sites made fast, measured before and after with Core Web Vitals.",
    get: [
      "A speed audit with PageSpeed and Core Web Vitals scores",
      "Image compression, lazy loading and modern formats",
      "Caching and CDN set up properly",
      "Heavy plugins, scripts and database bloat cleaned up",
      "A before-and-after report with the numbers",
    ],
    tags: ["Core Web Vitals", "Caching", "Image optimisation", "Database cleanup"],
    related: null,
    cta: { icon: "gauge", title: "Get a speed audit", note: "Before-and-after scores · Core Web Vitals" },
    image: ["09-speed-optimization.jpeg", "A stopwatch, for speed optimization"],
  },
];

/** "How a project runs" steps. */
export const PROCESS_STEPS: { title: string; text: string }[] = [
  { title: "Discovery call", text: "A short call about the site, the problem and what done looks like." },
  { title: "Scope & quote", text: "A written scope with a fixed quote and a timeline you can plan around." },
  { title: "Build & review", text: "Work happens on a staging site you can click through at every step." },
  { title: "Launch & support", text: "Go-live, a handover for your team, and fixes if anything comes up." },
];

/** "Ways to work together" cards. */
export const ENGAGEMENTS: { kicker: string; title: string; text: string }[] = [
  {
    kicker: "01 · Project",
    title: "Fixed scope",
    text: "A new site, plugin or migration with a clear brief, a fixed quote and a launch date.",
  },
  {
    kicker: "02 · Retainer",
    title: "Monthly hours",
    text: "A set number of hours each month for updates, improvements and support.",
  },
  {
    kicker: "03 · Quick fix",
    title: "Fix it now",
    text: "A broken plugin, a hacked site or an urgent bug, handled as a small one-off job.",
  },
];

export type FaqItem = { q: string; a: string };

export const SERVICE_FAQS: FaqItem[] = [
  {
    q: "Can you work on a site someone else built?",
    a: "Yes. A lot of my work starts with an existing site: a broken plugin, a slow store or a platform that needs to move. I start with a review so you know what you are dealing with before any work begins.",
  },
  {
    q: "Will my team be able to edit the site?",
    a: "That is the point. Sites are built with editable templates and clear fields, and every project ends with a short handover.",
  },
  {
    q: "Which time zone are you in?",
    a: "Islamabad, GMT+5. I work with clients across time zones, and replies come within 24 hours.",
  },
  {
    q: "Do you only work with WordPress?",
    a: "Mostly WordPress and WooCommerce, plus Laravel for APIs and back-office tools that sit next to them.",
  },
  {
    q: "How do we start?",
    a: "Book a call on the contact page or send a short brief. You will get a reply within 24 hours.",
  },
];
