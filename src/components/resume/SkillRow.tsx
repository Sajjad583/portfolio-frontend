import type { ResumeSkill } from "@/data/resume";

/** One row of the "Core skills" definition list. */
export default function SkillRow({ label, value }: ResumeSkill) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
