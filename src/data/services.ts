/* Types of the Services page content. The values come from the API (getContent("services" | "processSteps" | "engagements" | "serviceFaqs")). */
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
  /** Slug of the related project in the projects collection (case study card), or null */
  related: string | null;
  /** Next-step card when there is no related project */
  cta?: ServiceCta;
  /** Picture for the next-step card: [image URL, alt] */
  image?: [string, string];
};

/** "How a project runs" steps. */
export type ProcessStep = { title: string; text: string };
/** "Ways to work together" cards. */
export type Engagement = { kicker: string; title: string; text: string };

export type FaqItem = { q: string; a: string };
