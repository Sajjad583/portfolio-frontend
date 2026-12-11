import type { CSSProperties, ReactNode } from "react";

type SectionHeadProps = {
  /** Small label above the heading, e.g. "Skills" */
  eyebrow: string;
  /** Heading content (may contain <br /> and <em>) */
  title: ReactNode;
  /** id of the <h2>, referenced by the section's aria-labelledby */
  id: string;
  /** Extra class on the <h2> besides "h2x" */
  titleClassName?: string;
  /** Intro paragraph on the right */
  text: ReactNode;
  /** Colour of the intro text; dark sections use a light tint */
  textColor?: string;
};

/** Two-column section heading (.pg2) used on the About and Certifications pages. */
export default function SectionHead({ eyebrow, title, id, titleClassName, text, textColor = "var(--mute)" }: SectionHeadProps) {
  const style: CSSProperties = { margin: 0, maxWidth: "46ch", justifySelf: "end", color: textColor };
  return (
    <div className="pg2">
      <div data-rv="">
        <p className="eyb2">{eyebrow}</p>
        <h2 className={titleClassName ? `h2x ${titleClassName}` : "h2x"} id={id}>
          {title}
        </h2>
      </div>
      <p data-rv="" style={style}>
        {text}
      </p>
    </div>
  );
}
