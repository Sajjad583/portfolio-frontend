/** Home page content (copied verbatim from the static index.html). */

/* ---------- hero ---------- */

/** Words cycled in the hero "Currently" line (#rot). The first one is server-rendered. */
export const HOME_ROLES: readonly string[] = [
  "WordPress developer",
  "Laravel developer",
  "plugin builder",
  "WooCommerce specialist",
  "security tester",
];

export type HeroChip = { label: string; className: string };

export const HOME_CHIPS: HeroChip[] = [
  { label: "Sites that hold up", className: "hxchip" },
  { label: "Plugins · WooCommerce · APIs", className: "hxchip hxchip2" },
];

export const HOME_INTRO = "I build WordPress and Laravel systems that stay up and stay secure.";

/** Letters of the giant name are split into .hxc spans at render time. */
export const HOME_NAME = {
  label: "Sajjad Ahmad, WordPress and Laravel developer",
  words: ["Sajjad", "Ahmad"],
} as const;

export type HeroAction = { label: string; href: string; className: string };

export const HOME_ACTIONS: HeroAction[] = [
  { label: "Hire me", href: "/contact", className: "btn p hb1" },
  { label: "View résumé", href: "/resume", className: "btn hb2" },
];

export type HeroBullet = { n: string; label: string };

export const HOME_BULLETS: HeroBullet[] = [
  { n: "01", label: "Custom plugins" },
  { n: "02", label: "WooCommerce & EDD" },
  { n: "03", label: "Laravel & APIs" },
  { n: "04", label: "Migrations & security" },
];

export type AiToolId = "claude" | "anthropic" | "openai" | "gemini" | "grok" | "deepseek" | "cursor";

export type AiTool = { id: AiToolId; name: string; /** CSS rotation of the pinned tile (--r). */ tilt: string };

export const HOME_AI_TOOLKIT = {
  label: "AI tools I work with",
  kicker: "AI toolkit",
  text: "Faster builds and tighter security, with every line checked by hand.",
};

export const HOME_AI_TOOLS: AiTool[] = [
  { id: "claude", name: "Claude", tilt: "-5deg" },
  { id: "anthropic", name: "Anthropic", tilt: "3deg" },
  { id: "openai", name: "ChatGPT", tilt: "-2deg" },
  { id: "gemini", name: "Gemini", tilt: "4deg" },
  { id: "grok", name: "Grok", tilt: "-3deg" },
  { id: "deepseek", name: "DeepSeek", tilt: "2deg" },
  { id: "cursor", name: "Cursor", tilt: "-4deg" },
];

/** Portrait thought bubble: drawn from a shuffle bag, typed out one at a time. */
export const HOME_THOUGHTS: readonly string[] = [
  "Is this plugin doing one job, or five jobs badly?",
  "Back up first. Then be brave.",
  "Somebody's going to edit this page at 2 a.m. Keep it simple for them.",
  "A fast site is a polite site.",
  "Did I sanitise that input? Checking again.",
  "The best bug fix deletes code.",
  "WooCommerce checkout: where every millisecond costs money.",
  "Staging first. Always staging first.",
  "Hooks over hacks. Future me will say thanks.",
  "If the client can't update it, I haven't finished it.",
  "One more cup of chai, then the migration.",
  "Caching fixed it. Now, why was it slow?",
  "Read the error message. Slowly. Out loud if needed.",
  "Eloquent is nice, but let me see the SQL it runs.",
  "Nonces, capabilities, escaping. Every single time.",
  "Good naming saves a meeting.",
  "This query runs 400 times per page. Not on my watch.",
  "Ship it small, ship it often.",
  "Who else touches this? Write it for them.",
  "A green checkmark on a backup is the best kind of calm.",
  "Is this a feature, or a settings page nobody will open?",
  "Laravel route, controller, tests. Then the coffee.",
  "The plugin works. Now make it work on PHP 7.4 too.",
  "DNS changes: the slowest part of any launch.",
  "Every redirect has a story. Map them all.",
  "Old URLs keep their rankings when you move them right.",
  "Logs don't lie. People misremember.",
  "An API without docs is a riddle.",
  "Postman collection saved. Teammates will thank me.",
  "Clean code is just respect, written down.",
  "Is wp_options autoloading half a megabyte again?",
  "Two-factor on every admin. No exceptions.",
  "Let me reproduce it before I fix it.",
  "That plugin has 12 settings. The client needs 2.",
  "Mobile first, because most visitors are on a phone.",
  "If it's not in Git, it didn't happen.",
  "Shorter forms, more leads.",
  "Did the payment webhook arrive? Retry logic says yes.",
  "Accessible markup is just good markup.",
  "Small commits, clear messages, calm releases.",
  "Every security report ends with how to fix it.",
  "A slow admin is still a slow site.",
  "Image sizes first, then the fancy optimisations.",
  "Uptime is a feature. Nobody notices it until it's gone.",
  "Is this custom post type or just a page with ambition?",
  "Ask one more question before writing the code.",
  "A good brief saves a week.",
  "PHP warnings today are fatal errors tomorrow.",
  "The fastest request is the one you never make.",
  "Ship the boring, reliable version first.",
  "Cloudflare rules: one typo away from an outage.",
  "Test the checkout like a real customer would.",
  "Migrations done right feel like nothing happened.",
  "Readable beats clever.",
  "What breaks if this plugin is turned off?",
  "Version numbers matter. Bump them.",
  "Islamabad at night: quiet streets, loud keyboards.",
  "Every client site deserves the care I'd give my own.",
  "Measure it, then optimise it.",
  "Leave the codebase cleaner than I found it.",
];

/* ---------- stats band ---------- */

export type Stat = { label: string; value: string; /** Text value (class "sm"), not counted up. */ small?: boolean };

export const HOME_STATS: Stat[] = [
  { label: "Years shipping", value: "5" },
  { label: "Companies", value: "5" },
  { label: "Live projects", value: "16" },
  { label: "Focus", value: "WP · Woo · EDD · Laravel", small: true },
];

/* ---------- services ---------- */

export type HomeService = {
  href: string;
  title: string;
  desc: string;
  tags: string[];
  /** Project named in "See it in …". */
  example: string;
};

export const HOME_SERVICES: HomeService[] = [
  {
    href: "/services#wordpress",
    title: "WordPress builds",
    desc: "Custom themes and Elementor sites, built so your team can edit them without breaking anything.",
    tags: ["Custom themes", "Elementor", "ACF", "Custom post types"],
    example: "JET The Agency",
  },
  {
    href: "/services#plugins",
    title: "Plugins & WooCommerce",
    desc: "Custom plugins, booking and rental flows, and payment or API integrations for real stores.",
    tags: ["Custom plugins", "WooCommerce", "Bookings", "Payment gateways"],
    example: "Shop the Look Pro",
  },
  {
    href: "/services#migrations",
    title: "Migrations",
    desc: "Content, legacy data, users, memberships and subscriptions moved to WordPress, checked for accuracy.",
    tags: ["Legacy data", "Memberships", "Subscriptions", "Zero data loss"],
    example: "Cultured Magazine",
  },
  {
    href: "/services#security",
    title: "Security & Laravel",
    desc: "Penetration tests with clear reports, hardening and malware removal, plus Laravel REST APIs.",
    tags: ["Pen testing", "Hardening", "2FA", "Laravel APIs"],
    example: "DevProvider",
  },
];

/** Two-digit counter used by the gallery and service panels ("01"). */
export const pad2 = (n: number) => String(n).padStart(2, "0");
