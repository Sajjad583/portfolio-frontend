/* Custom SVGs of the shared shell, kept exactly as in the static site. */

/** The "SA." brand mark (header logo, menu top bar). */
export function SaMark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 34 28"
      width="34"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14 5.5H5.5V14h7v8.5H4" />
      <path d="M17.5 24 22.5 5l5 19" />
      <path d="M19.6 16.5h5.8" />
      <circle cx="31.6" cy="22.2" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

const soc = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Social icons of the header ".soc" row (stroke 1.8). */
export function SocialIcon({ icon }: { icon: "mail" | "whatsapp" | "linkedin" }) {
  if (icon === "mail")
    return (
      <svg {...soc}>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  if (icon === "whatsapp")
    return (
      <svg {...soc}>
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        <path d="M9 10c.5 2 2.5 4 5 5l1.3-1.3a.8.8 0 0 1 .9-.2l1.6.7" />
      </svg>
    );
  return (
    <svg {...soc}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/** Footer "back to top" arrow (20px, class "ico"). */
export function ArrowUpIcon() {
  return (
    <svg
      className="ico"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </svg>
  );
}

/** Thin arrow of the giant "Let's talk" link (no fixed size; stroke 1.6). */
export function GiantArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/** The decorative corner line next to captions (".xco"). */
export function CaptionLine() {
  return (
    <svg className="xco" viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="0,45 40,1 200,1" pathLength={1} />
    </svg>
  );
}
