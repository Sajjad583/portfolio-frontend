/* Project type and helpers for the Work page (and the Services case studies). The projects come from
   getContent("projects"); their order sets the "01 / 16" counters. */

export type ProjectCategory = "websites" | "plugins" | "migrations";

export type Project = {
  /** Anchor id on the work page (other pages link to /work#slug) */
  slug: string;
  /** Project name */
  name: string;
  /** Filter categories */
  cat: ProjectCategory[];
  /** Short type label, e.g. "WooCommerce plugin" */
  meta: string;
  /** Launch year ("" when not shown) */
  year: string;
  /** Client / location line */
  where: string;
  /** Live site URL */
  url: string;
  /** Domain shown in the "Visit …" link */
  dom: string;
  /** Description */
  desc: string;
  tags: string[];
  /** Cover image URL (Cloudinary), set in the admin */
  cover?: string;
};

/** Two-digit number used in cover names and counters: 0 → "01". */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Cover image URL of a project, from the database (empty when none is set). */
export const projectCover = (p: Project): string => p.cover ?? "";

/** Index of a project in `projects` by slug, or -1 when it is missing. */
export const projectIndex = (projects: Project[], slug: string) => projects.findIndex((p) => p.slug === slug);

export type WorkFilter = "all" | ProjectCategory;

/** Filter buttons on the work page, in order. */
export const WORK_FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "websites", label: "Websites" },
  { id: "plugins", label: "Plugins" },
  { id: "migrations", label: "Migrations" },
];

/** Number of projects in `projects` a filter shows. */
export const filterCount = (projects: Project[], f: WorkFilter) =>
  f === "all" ? projects.length : projects.filter((p) => p.cat.includes(f)).length;
