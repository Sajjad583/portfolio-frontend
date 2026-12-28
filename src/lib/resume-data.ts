import { apiBase } from "@/lib/api-base";
import { getContent, getSetting, type ContentKey, type ContentMap, type SettingsMap } from "@/lib/content";

type ListKey =
  | "resumeStats"
  | "resumeSkills"
  | "resumeExperience"
  | "resumeAwards"
  | "resumeLanguages"
  | "resumeCerts";

/** Everything the résumé sheet shows. */
export type ResumeData = { resume: SettingsMap["resume"] } & { [K in ListKey]: ContentMap[K][] };

async function collect(
  setting: () => Promise<SettingsMap["resume"]>,
  list: <K extends ContentKey>(key: K) => Promise<ContentMap[K][]>,
): Promise<ResumeData> {
  const [resume, resumeStats, resumeSkills, resumeExperience, resumeAwards, resumeLanguages, resumeCerts] =
    await Promise.all([
      setting(),
      list("resumeStats"),
      list("resumeSkills"),
      list("resumeExperience"),
      list("resumeAwards"),
      list("resumeLanguages"),
      list("resumeCerts"),
    ]);
  return { resume, resumeStats, resumeSkills, resumeExperience, resumeAwards, resumeLanguages, resumeCerts };
}

/** The cached content the site's pages use. */
export const getResumeData = () => collect(() => getSetting("resume"), getContent);

/** One collection straight from the API, or null if it can't be reached. Never cached. */
async function fetchFresh<K extends ContentKey>(key: K): Promise<ContentMap[K][] | null> {
  try {
    const res = await fetch(`${apiBase()}/api/content/${key}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { items?: unknown };
    return Array.isArray(data.items) ? (data.items as ContentMap[K][]) : null;
  } catch {
    return null;
  }
}

/**
 * The current database content, used for the PDF. A collection the API can't deliver falls back to the copy the site
 * is showing, so the download keeps working while the backend is down.
 */
export const getFreshResumeData = () =>
  collect(
    async () => (await fetchFresh("settings"))?.find((i) => i.key === "resume")?.value as SettingsMap["resume"] | undefined
      ?? getSetting("resume"),
    async (key) => (await fetchFresh(key)) ?? getContent(key),
  );
