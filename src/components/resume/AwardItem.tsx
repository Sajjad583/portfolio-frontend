import type { ResumeAward } from "@/data/resume";

/** One line of the Recognition list. */
export default function AwardItem({ year, title }: ResumeAward) {
  return (
    <li>
      <span className="cvd">{year}</span>
      {title}
    </li>
  );
}
