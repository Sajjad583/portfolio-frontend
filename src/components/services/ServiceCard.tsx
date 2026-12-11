import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";
import ServiceVisual from "./ServiceVisual";

type ServiceCardProps = {
  service: Service;
  /** Position in the stack (sets the --i custom property) */
  index: number;
  /** Projects, for the related case study visual */
  projects: Project[];
};

/** One service (`article.sx.sx2`): text and "What you get" on the left, visual on the right. */
export default function ServiceCard({ service: s, index, projects }: ServiceCardProps) {
  return (
    <article className="sx sx2" id={s.id} style={{ "--i": index } as CSSProperties}>
      <div className="sxl">
        <span className="sxn" aria-hidden="true">
          {s.n}
        </span>
        <h2 className="sxh">{s.title}</h2>
        <p className="lead">{s.lead}</p>
        <ul className="tags">
          {s.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <details className="sxd" open>
          <summary>
            What you get <span aria-hidden="true">+</span>
          </summary>
          <ul>
            {s.get.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </details>
      </div>
      <div className="sxr">
        <ServiceVisual service={s} projects={projects} />
      </div>
    </article>
  );
}
