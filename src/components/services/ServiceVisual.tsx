/* eslint-disable @next/next/no-img-element -- the services card CSS targets this exact <img> markup */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { projectCover, projectIndex, type Project } from "@/data/projects";
import type { Service } from "@/data/services";

/** Caption + arrow shared by every visual variant. */
function Caption({ small, strong, em }: { small: string; strong: string; em: string }) {
  return (
    <span className="sxvc">
      <span>
        <small>{small}</small>
        <strong>{strong}</strong>
        <em>{em}</em>
      </span>
      <span className="sxva" aria-hidden="true">
        <Icon name="ur" size={20} />
      </span>
    </span>
  );
}

/**
 * Right-hand side of a service card (`a.sxv`): the related case study (links to /work#slug),
 * otherwise a "Next step" picture card, otherwise a "Next step" icon card (both link to /contact).
 */
export default function ServiceVisual({ service: s, projects }: { service: Service; projects: Project[] }) {
  const i = s.related ? projectIndex(projects, s.related) : -1;
  if (i >= 0) {
    const p = projects[i];
    return (
      <Link className="sxv" href={`/work#${p.slug}`} aria-label={`See ${p.name} on the work page`}>
        <img src={projectCover(p)} alt={`${p.name} website`} loading="lazy" decoding="async" />
        <Caption small={`Case study${p.year ? ` · ${p.year}` : ""}`} strong={p.name} em={`${p.meta} · ${p.where}`} />
      </Link>
    );
  }
  if (!s.cta) return null;
  if (s.image) {
    return (
      <Link className="sxv" href="/contact" aria-label={s.cta.title}>
        <img src={`/images/${s.image[0]}`} alt={s.image[1]} loading="lazy" decoding="async" />
        <Caption small="Next step" strong={s.cta.title} em={s.cta.note} />
      </Link>
    );
  }
  return (
    <Link className="sxv sxvd" href="/contact">
      <span className="sxvi" aria-hidden="true">
        <Icon name={s.cta.icon} size={64} />
      </span>
      <Caption small="Next step" strong={s.cta.title} em={s.cta.note} />
    </Link>
  );
}
