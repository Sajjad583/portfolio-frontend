import type { SkillIcon } from "@/data/home-skills";

/** One tech-stack logo in the marquee. */
export function SkillLogo({ name, path }: SkillIcon) {
  return (
    <li title={name}>
      <svg viewBox="0 0 24 24" role="img" aria-label={name}>
        <path d={path} />
      </svg>
    </li>
  );
}

/** Tech-stack marquee under the hero (div.mq.mqi). The list is rendered twice for a seamless loop. */
export default function SkillsMarquee({ skills }: { skills: SkillIcon[] }) {
  const items = skills.map((s) => <SkillLogo key={s.name} {...s} />);
  return (
    <div className="mq mqi" aria-label="Skills">
      <ul>{items}</ul>
      <ul aria-hidden="true">{items}</ul>
    </div>
  );
}
