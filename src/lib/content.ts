import { cacheLife, cacheTag } from "next/cache";
import { ABOUT_STATS, AWARDS, PRINCIPLES, SKILLS, type Award, type Principle, type SkillGroup, type Stat } from "@/data/about";
import { CERTIFICATIONS, type Certification } from "@/data/certifications";
import { EXPERIENCE, type ExperienceItem } from "@/data/experience";
import { PROJECTS, type Project } from "@/data/projects";
import { ENGAGEMENTS, PROCESS_STEPS, SERVICE_FAQS, SERVICES, type FaqItem, type Service } from "@/data/services";

/** Item type of every content collection served by the API (same shapes as the static data arrays). */
export type ContentMap = {
  projects: Project;
  services: Service;
  processSteps: (typeof PROCESS_STEPS)[number];
  engagements: (typeof ENGAGEMENTS)[number];
  serviceFaqs: FaqItem;
  experience: ExperienceItem;
  certifications: Certification;
  skills: SkillGroup;
  awards: Award;
  principles: Principle;
  aboutStats: Stat;
};

export type ContentKey = keyof ContentMap;

/** Static data: the fallback when the API is not configured, unreachable, errors or returns no items. */
const FALLBACK: { [K in ContentKey]: ContentMap[K][] } = {
  projects: PROJECTS,
  services: SERVICES,
  processSteps: PROCESS_STEPS,
  engagements: ENGAGEMENTS,
  serviceFaqs: SERVICE_FAQS,
  experience: EXPERIENCE,
  certifications: CERTIFICATIONS,
  skills: SKILLS,
  awards: AWARDS,
  principles: PRINCIPLES,
  aboutStats: ABOUT_STATS,
};

const TIMEOUT_MS = 5000;

/**
 * Items of a content collection from `GET {API_URL}/api/content/:key`, cached with `"use cache"` and tagged
 * `content:<key>` so the admin can refresh it through /api/revalidate. Falls back to the static array when API_URL is
 * unset (no network call), or on a timeout, network error, non-2xx response or empty `items`.
 */
export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K][]> {
  "use cache";
  cacheTag(`content:${key}`);
  cacheLife("hours");

  const fallback = FALLBACK[key];
  const base = process.env.API_URL;
  if (!base) return fallback;

  try {
    const res = await fetch(`${base.replace(/\/+$/, "")}/api/content/${key}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return fallback;
    const data = (await res.json()) as { items?: unknown };
    if (!Array.isArray(data.items) || data.items.length === 0) return fallback;
    return data.items as ContentMap[K][];
  } catch {
    return fallback;
  }
}
