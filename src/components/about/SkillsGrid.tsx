import type { SkillGroup } from "@/data/about";

/** Six numbered skill groups with tag lists (dark "Skills" section). */
export default function SkillsGrid({ items }: { items: SkillGroup[] }) {
  return (
    <div className="skg" data-rvs="">
      {items.map((g) => (
        <article key={g.n}>
          <small>{g.n}</small>
          <div>
            <h3>{g.title}</h3>
            <ul className="tags">
              {g.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
