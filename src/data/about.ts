import type { IconName } from "@/components/ui/Icon";

/* Types of the About page content. The values come from the API (getContent("skills" | "awards" | "principles" | "aboutStats")). */

export type SkillGroup = { n: string; title: string; tags: string[] };

export type Award = { n: string; date: string; title: string; text: string };

/** "How I work" panels under the intro. */
export type Principle = { icon: IconName; title: string; text: string; tags: string[] };

export type Stat = { label: string; value: string; small?: boolean };
