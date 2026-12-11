import type { ReactNode } from "react";

type SectionHeadingProps = {
  num: string;
  title: string;
  /** Extra content after the title (e.g. the verify link in Certifications). */
  children?: ReactNode;
};

/** Numbered heading used by every résumé section ("01 Profile"). */
export default function SectionHeading({ num, title, children }: SectionHeadingProps) {
  return (
    <h2 className="cvh">
      <b>{num}</b>
      <span>{title}</span>
      {children}
    </h2>
  );
}
