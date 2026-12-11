import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bug,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code,
  Database,
  Download,
  Gauge,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

/** LinkedIn line icon (Lucide dropped brand icons, so this one keeps the site's original paths). */
function LinkedInLine(props: LucideProps) {
  const { size = 24, strokeWidth = 2, className, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/** Short names used across the site (kept from the original build script). */
export const ICONS = {
  dl: Download,
  code: Code,
  bug: Bug,
  gauge: Gauge,
  ur: ArrowUpRight,
  r: ArrowRight,
  l: ArrowLeft,
  cl: ChevronLeft,
  cr: ChevronRight,
  mail: Mail,
  chat: MessageCircle,
  li: LinkedInLine,
  ph: Phone,
  ok: Check,
  cal: CalendarPlus,
  layers: Layers,
  db: Database,
  shield: ShieldCheck,
  clock: Clock,
} satisfies Record<string, LucideIcon | typeof LinkedInLine>;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  /** Class on the <svg>. The original site uses "lu" for inline arrows and "ico" in buttons. */
  className?: string;
  strokeWidth?: number;
};

/** Line icon from lucide-react. Decorative: always aria-hidden. */
export default function Icon({ name, size = 18, className = "lu", strokeWidth = 2 }: IconProps) {
  const Cmp = ICONS[name];
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" />;
}
