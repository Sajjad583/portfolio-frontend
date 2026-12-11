/* Résumé content (ported from the static site's cvdata.js). Text is copied exactly. */

export type ResumeCompany = { name: string; url?: string };

export type ResumeExperience = {
  dates: string;
  role: string;
  company: ResumeCompany;
  location: string;
  bullets: string[];
};

export type ResumeSkill = { label: string; value: string };
export type ResumeAward = { year: string; title: string };
export type ResumeStat = { value: string; label: string };
export type ResumeLanguage = { name: string; level: string; note?: string };
export type ResumeCert = { year: string; title: string; issuer: string };

export const RESUME_HERO = {
  kicker: "Index",
  label: "Read it first",
  title: "Résumé",
  chips: ["WordPress · Laravel", "5 years shipping"] as [string, string],
  lead: "Roles, skills, education and awards in one document. Read it here, then download the same design as a PDF.",
  band: ["5 years shipping", "5 companies", "16 live projects", "GMT+5"],
};

/** Download bar above the document. */
export const RESUME_FILE = {
  name: "Sajjad_Ahmad_Resume.pdf",
  meta: "2 pages · A4 · 2026 edition",
  cue: "Résumé starts here",
};

export const RESUME_HEADER = {
  brand: ["Portfolio", "Est. 2022"] as [string, string],
  docLabel: "Résumé · 2026 · No. 01",
  firstName: "Sajjad",
  lastName: "Ahmad",
  stampText: "WORDPRESS · LARAVEL · SECURITY · ISLAMABAD · EST. 2022 ·",
  role: "WordPress & Laravel Developer",
  roleFocus: "Web Application Security",
  location: "Islamabad, Pakistan",
  email: "sajjadahmadwaseer@gmail.com",
  phone: "+92 343 5252754",
  phoneHref: "tel:+923435252754",
  linkedinHref: "https://linkedin.com/in/sajjad-ahmad754",
  linkedinLabel: "linkedin.com/in/sajjad-ahmad754",
  availability: "Open to remote work across all time zones",
};

export const RESUME_PROFILE =
  "WordPress and Laravel Developer with 5 years of experience building, customizing and maintaining websites and web applications for international and local clients. Specializes in custom WordPress theme and plugin development, WooCommerce and membership/subscription sites, LMS platforms, and complex migrations from custom platforms to WordPress. Brings a security-first approach from hands-on penetration testing and hardening work, plus solid backend skills in Laravel, PHP, MySQL and REST APIs.";

export const RESUME_STATS: ResumeStat[] = [
  { value: "5", label: "Years shipping" },
  { value: "5", label: "Companies" },
  { value: "16", label: "Live projects" },
];

export const RESUME_SKILLS: ResumeSkill[] = [
  {
    label: "WordPress",
    value: "Custom themes & plugins, WooCommerce, Easy Digital Downloads, membership & subscriptions, LearnDash, Tutor LMS, ACF, Elementor, custom post types, taxonomies, shortcodes, REST API"
  },
  {
    label: "Laravel & APIs",
    value: "Laravel applications, Eloquent ORM, RESTful APIs, third-party API integrations, Postman API testing"
  },
  {
    label: "AI tools",
    value: "Claude, ChatGPT, Gemini, Grok, DeepSeek, Cursor for coding, debugging & security review"
  },
  {
    label: "Backend",
    value: "PHP, MySQL, AJAX, payment gateway integrations"
  },
  {
    label: "Frontend",
    value: "HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap, responsive & cross-browser design"
  },
  {
    label: "Performance & Ops",
    value: "Domain & hosting management, site migrations, caching, database optimization, Cloudflare, DNS, SSL, cPanel, Linux, Git/GitHub deployments"
  },
  {
    label: "Security",
    value: "Hardening, vulnerability assessment, penetration testing (SQLi, XSS, access control), malware removal, 2FA, log analysis, incident response"
  }
];

export const RESUME_EXPERIENCE: ResumeExperience[] = [
  {
    dates: "Feb 2026 – Present",
    role: "WordPress Developer – Web Application Security & Infrastructure",
    company: {
      name: "Proto IT Consultants",
      url: "https://protogroup.co/"
    },
    location: "Pakistan",
    bullets: [
      "Built and launched ChronoMate, a custom WordPress plugin for scheduling, time tracking and appointments with calendar integration and automated reminders.",
      "Run security assessments and penetration tests on internal and client applications, finding and fixing SQLi, XSS, authentication and access-control flaws.",
      "Harden WordPress sites with malware detection, brute-force protection, SSL and two-factor authentication.",
      "Manage server deployment, hosting, DNS and Cloudflare setup, and Git-based release workflows.",
      "Write security reports with risk ratings, proof-of-concept details and clear remediation steps."
    ]
  },
  {
    dates: "Aug 2025 – Nov 2025",
    role: "WordPress Developer",
    company: {
      name: "Markloops",
      url: "https://markloops.com/"
    },
    location: "Islamabad, Pakistan",
    bullets: [
      "Developed custom plugins and responsive themes to client specifications.",
      "Delivered LMS platforms on LearnDash and Tutor LMS, including course setup, student management and payment integration.",
      "Integrated and customized WooCommerce for eCommerce and subscription-based websites.",
      "Migrated sites across servers and hosts with full data integrity and minimal downtime.",
      "Improved site speed through caching, database optimization and code fixes."
    ]
  },
  {
    dates: "Nov 2023 – Aug 2025",
    role: "WordPress & Laravel Developer",
    company: {
      name: "The Right Software",
      url: "https://therightsw.com/"
    },
    location: "Rawalpindi, Pakistan",
    bullets: [
      "Built WooCommerce and Easy Digital Downloads payment gateway plugins.",
      "Developed custom solutions, including an AI-based checkout tracking plugin.",
      "Built and maintained Laravel web applications with optimized MySQL schemas (from Oct 2024).",
      "Designed RESTful APIs for product search, cart management and quote requests, and integrated third-party APIs.",
      "Implemented secure authentication and data validation, and ran regular testing and performance tuning."
    ]
  },
  {
    dates: "Nov 2022 – Oct 2023",
    role: "Junior WordPress Developer",
    company: {
      name: "Hammani Tech (Pvt.) Ltd.",
      url: "https://hammanitech.com/"
    },
    location: "Islamabad, Pakistan",
    bullets: [
      "Built custom WordPress themes from scratch with HTML5, CSS3, JavaScript and PHP.",
      "Created custom post types, taxonomies, shortcodes, widgets and page templates.",
      "Supported performance, security and troubleshooting across client sites."
    ]
  },
  {
    dates: "Apr 2022 – Sep 2022",
    role: "Junior WordPress Developer",
    company: {
      name: "EBridge",
      url: "https://ebridge.com.pk/"
    },
    location: "Islamabad, Pakistan",
    bullets: [
      "Contributed to commercial WooCommerce plugins: Sales Countdown Timer, Shop the Look Pro, and Guest Address Display.",
      "Developed, tested and debugged plugin features following WordPress coding standards."
    ]
  },
  {
    dates: "Jan 2022 – Mar 2022",
    role: "WordPress Developer Intern",
    company: {
      name: "EBridge",
      url: "https://ebridge.com.pk/"
    },
    location: "Islamabad, Pakistan",
    bullets: [
      "Built plugin features with CRUD operations and assisted senior developers with debugging."
    ]
  }
];

export const RESUME_EDUCATION = {
  degree: "BS Computer Science (Honours)",
  school: "University of Engineering & Technology (UET), Taxila",
  grade: "CGPA 3.42 / 4.00",
  dates: "2018 – 2022",
};

export const RESUME_AWARDS: ResumeAward[] = [
  {
    year: "2021",
    title: "NUML Open House, AI Showcase"
  },
  {
    year: "2019",
    title: "Certificate of Merit & Scholarship, APCOMS"
  },
  {
    year: "2017",
    title: "PEEF Merit Scholarship"
  }
];

export const RESUME_LANGUAGES: ResumeLanguage[] = [
  { name: "English", level: "Professional", note: "Oxford ELLT Level 7 · CEFR B2 · ID 896409" },
  { name: "Urdu", level: "Native" },
];

export const RESUME_CERT_VERIFY = {
  href: "https://digiskills.pk/verify",
  heading: "Verify IDs at digiskills.pk/verify",
  label: "digiskills.pk/verify",
  note: "DigiSkills Training Program by Virtual University & Ignite, Ministry of IT & Telecom. Verify any ID at ",
};

export const RESUME_CERTS: ResumeCert[] = [
  { year: "2026", title: "Artificial Intelligence using Python", issuer: "DigiSkills · ID PMSFQKHMK" },
  { year: "2026", title: "Shopify Development & Dropshipping", issuer: "DigiSkills · ID REMTGPMK5" },
  { year: "2021", title: "Amal Career-Prep Fellowship", issuer: "Amal Academy · Honours, batch 170" },
  { year: "2020", title: "SEO (Search Engine Optimization)", issuer: "DigiSkills · ID 6CMQR44PQ" },
  { year: "2020", title: "E-commerce Management", issuer: "DigiSkills · ID TEJKZD5PQ" },
  { year: "2020", title: "Digital Marketing", issuer: "DigiSkills · ID 8FG2BY7PQ" },
  { year: "2019", title: "Critical Thinking at University", issuer: "University of Leeds · FutureLearn" },
  { year: "2019", title: "WordPress", issuer: "DigiSkills · ID YZ2PGQMPQ" },
];

export const RESUME_FOOTER = "Sajjad Ahmad — Portfolio";
