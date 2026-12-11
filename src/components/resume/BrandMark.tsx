type BrandMarkProps = {
  className?: string;
  width?: number;
  height?: number;
  /** Position when nested inside another SVG (the stamp). */
  x?: number;
  y?: number;
  /** The nested stamp mark has no aria-hidden of its own. */
  decorative?: boolean;
};

/** The "SA." brand mark, drawn exactly as in the static site. */
export default function BrandMark({ className, width = 34, height = 28, x, y, decorative = true }: BrandMarkProps) {
  return (
    <svg
      className={className}
      x={x}
      y={y}
      viewBox="0 0 34 28"
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="miter"
      aria-hidden={decorative ? "true" : undefined}
    >
      <path d="M14 5.5H5.5V14h7v8.5H4" />
      <path d="M17.5 24 22.5 5l5 19" />
      <path d="M19.6 16.5h5.8" />
      <circle cx="31.6" cy="22.2" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
