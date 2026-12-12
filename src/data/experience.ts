/* Experience timeline type. Roles come from getContent("experience"); company sites and logos from getContent("companies"). */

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
