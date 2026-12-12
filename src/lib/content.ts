import { cacheLife, cacheTag } from "next/cache";
import snapshot from "@/data/content-snapshot.json";
import { apiBase } from "@/lib/api-base";
import type { Award, Principle, SkillGroup, Stat } from "@/data/about";
import type { Certification } from "@/data/certifications";
import type { ExperienceItem } from "@/data/experience";
import type { Project } from "@/data/projects";
import type { Engagement, FaqItem, ProcessStep, Service } from "@/data/services";
import type { AiTool, HeroAction, HeroBullet, HeroChip, HomeService } from "@/data/home";
import type { HomeProject } from "@/data/home-projects";
import type { SkillIcon } from "@/data/home-skills";
import type { SocialLink } from "@/data/navigation";
import type {
  ResumeAward,
  ResumeCert,
  ResumeExperience,
  ResumeLanguage,
  ResumeSkill,
  ResumeStat,
} from "@/data/resume";
import type { Budget, ContactChannel, MeetingType } from "@/data/contact";
import type { SiteInfo } from "@/data/site";

/** A one-line text entry (hero roles, thoughts, meeting formats, project types). */
export type TextItem = { text: string };
/** A company used by the experience timeline: its website and logo (both optional). */
export type Company = { name: string; site: string; logo: string };

/** Item type of every content collection served by the API. */
export type ContentMap = {
  projects: Project;
  services: Service;
  processSteps: ProcessStep;
  engagements: Engagement;
  serviceFaqs: FaqItem;
  experience: ExperienceItem;
  certifications: Certification;
  skills: SkillGroup;
  awards: Award;
  principles: Principle;
  aboutStats: Stat;
  companies: Company;
  homeRoles: TextItem;
  homeThoughts: TextItem;
  homeBullets: HeroBullet;
  homeStats: Stat;
  homeServices: HomeService;
  homeAiTools: AiTool;
  homeProjects: HomeProject;
  homeSkills: SkillIcon;
  socialLinks: SocialLink;
  resumeStats: ResumeStat;
  resumeSkills: ResumeSkill;
  resumeExperience: ResumeExperience;
  resumeAwards: ResumeAward;
  resumeLanguages: ResumeLanguage;
  resumeCerts: ResumeCert;
  contactChannels: ContactChannel;
  meetingTypes: MeetingType;
  meetingFormats: TextItem;
  projectTypes: TextItem;
  budgets: Budget;
  settings: SettingItem;
};

export type ContentKey = keyof ContentMap;

/** Props of the shared page header (PageHero), without the computed superscript. */
export type HeroContent = {
  kicker: string;
  label: string;
  title: string;
  chips: [string, string];
  lead: string;
  band: string[];
};

/** Values of the single-entry "settings" collection, by key. */
export type SettingsMap = {
  site: SiteInfo;
  home: {
    intro: string;
    name: { label: string; words: string[] };
    chips: HeroChip[];
    actions: HeroAction[];
    aiToolkit: { label: string; kicker: string; text: string };
    projectsEnd: { href: string; desc: string };
    /** Hero portrait image URL (Cloudinary). */
    portrait: string;
  };
  heroes: Record<"work" | "services" | "about" | "certifications" | "contact" | "resume", HeroContent>;
  resume: {
    file: { name: string; meta: string; cue: string };
    header: {
      brand: [string, string];
      docLabel: string;
      firstName: string;
      lastName: string;
      stampText: string;
      role: string;
      roleFocus: string;
      location: string;
      email: string;
      phone: string;
      phoneHref: string;
      linkedinHref: string;
      linkedinLabel: string;
      availability: string;
    };
    profile: string;
    education: { degree: string; school: string; grade: string; dates: string };
    certVerify: { href: string; heading: string; label: string; note: string };
    footer: string;
  };
  contact: {
    booking: { to: string; wa: string; tzOffset: number; open: number; close: number; aheadDays: number; leadHours: number };
    steps: string[];
  };
  certifications: { verifyUrl: string };
};

export type SettingKey = keyof SettingsMap;
export type SettingItem = { [K in SettingKey]: { key: K; label: string; value: SettingsMap[K] } }[SettingKey];

/**
 * Last-resort copy of every collection, used only when the API has never answered for a collection (e.g. a build
 * while the backend is down). `npm run snapshot` (also run before every build) refreshes it from the API.
 */
const SNAPSHOT = snapshot as unknown as { [K in ContentKey]: ContentMap[K][] };

const TIMEOUT_MS = 15000;

/**
 * Items of a content collection from `GET {API_URL}/api/content/:key`.
 *
 * Cached with `"use cache"` and tagged `content:<key>`. A successful answer is kept for a long time (`max`): it only
 * changes when the admin saves, which calls /api/revalidate for that tag and reloads the pages while the backend is up.
 * So once your edits are on the site they stay there even when the backend is off. If the API can't be reached, the
 * snapshot is returned with a short lifetime (`minutes`) so the site retries the API soon after.
 */
export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K][]> {
  "use cache";
  cacheTag(`content:${key}`);

  try {
    const res = await fetch(`${apiBase()}/api/content/${key}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.ok) {
      const data = (await res.json()) as { items?: unknown };
      if (Array.isArray(data.items)) {
        /* With REVALIDATE_SECRET the admin refreshes pages on save, so keep the copy long. Without it, check the API
           every minute in the background so admin edits still show up quickly (the old copy is served meanwhile). */
        if (process.env.REVALIDATE_SECRET) cacheLife("max");
        else cacheLife({ stale: 60, revalidate: 60, expire: 31536000 });
        return data.items as ContentMap[K][];
      }
    }
  } catch {
    /* fall through to the snapshot */
  }
  cacheLife("minutes");
  return SNAPSHOT[key] ?? [];
}

/** One entry of the "settings" collection (site details, page headers, résumé and booking text). */
export async function getSetting<K extends SettingKey>(key: K): Promise<SettingsMap[K]> {
  const items = await getContent("settings");
  const found = items.find((i) => i.key === key) ?? SNAPSHOT.settings.find((i) => i.key === key);
  return found!.value as SettingsMap[K];
}

/** Two-digit count for a page header superscript, e.g. 7 → "07". */
export const countLabel = (n: number) => String(n).padStart(2, "0");
