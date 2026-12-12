/** Home page content types. The values come from the API (see `src/lib/content.ts`). */

/* ---------- hero ---------- */

export type HeroChip = { label: string; className: string };

export type HeroAction = { label: string; href: string; className: string };

export type HeroBullet = { n: string; label: string };

/** Tools with a glyph in AiToolIcon. Any other id renders without an icon. */
export type AiToolId = "claude" | "anthropic" | "openai" | "gemini" | "grok" | "deepseek" | "cursor";

export type AiTool = { id: AiToolId; name: string; /** CSS rotation of the pinned tile (--r). */ tilt: string };

/* ---------- stats band ---------- */

export type Stat = { label: string; value: string; /** Text value (class "sm"), not counted up. */ small?: boolean };

/* ---------- services ---------- */

export type HomeService = {
  href: string;
  title: string;
  desc: string;
  tags: string[];
  /** Project named in "See it in …". */
  example: string;
};

/** Two-digit counter used by the gallery and service panels ("01"). */
export const pad2 = (n: number) => String(n).padStart(2, "0");
