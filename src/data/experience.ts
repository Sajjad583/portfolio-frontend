/** Company websites, keyed by company name (the part before " · " in `org`). */
export const COMPANY_SITES: Record<string, string> = {
  "Proto IT Consultants": "https://protogroup.co/",
  Markloops: "https://markloops.com/",
  "The Right Software": "https://therightsw.com/",
  "Hammani Tech": "https://hammanitech.com/",
  "Hammani Tech (Pvt.) Ltd.": "https://hammanitech.com/",
  EBridge: "https://ebridge.com.pk/",
  "UET Taxila": "https://www.uettaxila.edu.pk/",
};

/** Monochrome logos in public/images/logos/, keyed by company name. */
export const COMPANY_LOGOS: Record<string, string> = {
  "Proto IT Consultants": "proto-it-mono.png",
  Markloops: "markloops-mono.png",
  "The Right Software": "the-right-software-mono.png",
  "Hammani Tech": "hammani-tech-mono.png",
  EBridge: "ebridge-mono.png",
  "UET Taxila": "uet-taxila-mono.png",
};

export type ExperienceItem = {
  /** Big year in the left column */
  year: string;
  /** Date range under the year */
  range: string;
  role: string;
  /** "Company · Place" (company alone is allowed) */
  org: string;
  description: string;
  /** Project slug on the work page; adds a "Plugins" link */
  workSlug?: string;
};

/** Roles since 2022, newest first. */
export const EXPERIENCE: ExperienceItem[] = [
  {
    year: "2026",
    range: "Feb 2026 – Now",
    role: "WordPress Developer, Web App Security",
    org: "Proto IT Consultants · Pakistan",
    description:
      "Built ChronoMate, a WordPress plugin for scheduling, time tracking and appointments with calendar sync and reminders. Run security assessments and penetration tests, harden WordPress, and handle servers, DNS and Cloudflare.",
  },
  {
    year: "2025",
    range: "Aug – Nov 2025",
    role: "WordPress Developer",
    org: "Markloops · Islamabad",
    description:
      "Custom plugins and themes, LMS builds on LearnDash and Tutor LMS, WooCommerce subscriptions, and migrations between hosts without losing data.",
  },
  {
    year: "2023",
    range: "Nov 2023 – Aug 2025",
    role: "WordPress & Laravel Developer",
    org: "The Right Software · Rawalpindi",
    description:
      "Payment gateway plugins for WooCommerce and Easy Digital Downloads and an AI-based checkout tracking plugin, then Laravel apps from Oct 2024 with REST APIs for product search, carts and quote requests.",
  },
  {
    year: "2022",
    range: "Nov 2022 – Oct 2023",
    role: "Junior WordPress Developer",
    org: "Hammani Tech · Islamabad",
    description: "Custom themes from scratch in PHP, HTML, CSS and JavaScript, with custom post types, taxonomies and page templates.",
  },
  {
    year: "2022",
    range: "Apr – Sep 2022",
    role: "Junior WordPress Developer",
    org: "EBridge · Islamabad",
    description:
      "Worked on WooCommerce Marketplace plugins: Sales Countdown Timer, Shop the Look Pro and Guest Address on the Thank You page.",
    workSlug: "shop-the-look-pro",
  },
  {
    year: "2022",
    range: "Jan – Mar 2022",
    role: "WordPress Developer Intern",
    org: "EBridge · Islamabad",
    description: "Three months of WordPress plugin development: CRUD features, debugging and fixes alongside senior developers.",
  },
  {
    year: "2018",
    range: "2018 – 2022",
    role: "BSCS (Honours), Computer Science",
    org: "UET Taxila",
    description:
      "Bachelor of Science in Computer Science, University of Engineering & Technology, Taxila. Graduated February 2022 with a CGPA of 3.42 / 4.00.",
  },
];
