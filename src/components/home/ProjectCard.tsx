/* eslint-disable @next/next/no-img-element -- gallery CSS and GSAP target these exact <img> elements */
import Icon from "@/components/ui/Icon";
import { pad2 } from "@/data/home";
import type { HomeProject } from "@/data/home-projects";

type ProjectCardProps = {
  project: HomeProject;
  /** Zero-based position in the gallery. */
  index: number;
  total: number;
};

/** One card of the home gallery track (a.hc). */
export default function ProjectCard({ project: p, index, total }: ProjectCardProps) {
  return (
    <a className="hc" href={p.url} target="_blank" rel="noopener">
      <span className="hcf">
        <img className="hci" src={p.shot} alt={p.shotAlt} loading="lazy" />
        <img className="hcc" src={p.cover} alt="" loading="lazy" decoding="async" width={1344} height={756} />
        <span className="hco" aria-hidden="true">
          <Icon name="ur" size={20} />
        </span>
      </span>
      <span className="hcm">
        <span>{`${pad2(index + 1)} / ${pad2(total)}`}</span>
        <span>{p.meta}</span>
      </span>
      <span className="hct">{p.title}</span>
      <span className="hcd">{p.desc}</span>
      <span className="hcv">
        Visit live site <Icon name="ur" size={14} />
      </span>
    </a>
  );
}
