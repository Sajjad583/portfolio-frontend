import type { ReactNode } from "react";
import SectionHeading from "./SectionHeading";

type ResumeSectionProps = {
  num: string;
  title: string;
  /** Extra content inside the heading, after the title. */
  headingExtra?: ReactNode;
  children: ReactNode;
};

/** A plain <section> of the résumé with its numbered heading. */
export default function ResumeSection({ num, title, headingExtra, children }: ResumeSectionProps) {
  return (
    <section>
      <SectionHeading num={num} title={title}>
        {headingExtra}
      </SectionHeading>
      {children}
    </section>
  );
}
