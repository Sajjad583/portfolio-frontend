/* eslint-disable @next/next/no-img-element -- the work grid CSS targets this exact <img> markup */
import Icon from "@/components/ui/Icon";
import { pad2, projectCover, type Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  /** Position in PROJECTS (sets the cover file and the "01 / 16" counter) */
  index: number;
  /** Total number of projects, for the counter */
  total: number;
  /** Hidden by the active filter */
  hidden?: boolean;
};

/** One project in the work grid (`article.wc`). */
export default function ProjectCard({ project: p, index, total, hidden = false }: ProjectCardProps) {
  return (
    <article className="wc" id={p.slug} data-cat={p.cat.join(" ")} hidden={hidden}>
      <a
        className="wcf"
        href={p.url}
        target="_blank"
        rel="noopener"
        aria-label={`Visit the ${p.name} live site (opens in a new tab)`}
      >
        <img
          src={projectCover(p, index)}
          alt=""
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
          width={1344}
          height={756}
        />
        <span className="hco" aria-hidden="true">
          <Icon name="ur" size={20} />
        </span>
      </a>
      <div className="wcm">
        <span>
          {pad2(index + 1)} / {pad2(total)}
        </span>
        <span>
          {p.meta}
          {p.year ? ` · ${p.year}` : ""}
        </span>
      </div>
      <h2 className="wct">{p.name}</h2>
      <p className="wcd">{p.desc}</p>
      <ul className="tags">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="wcx">
        <small>{p.where}</small>
        <a className="lk" href={p.url} target="_blank" rel="noopener">
          Visit {p.dom} <Icon name="ur" size={14} />
        </a>
      </div>
    </article>
  );
}
