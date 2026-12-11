import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { pad2 } from "@/data/home";
import type { HomeProject } from "@/data/home-projects";
import ProjectCard from "./ProjectCard";
import SectionHead from "./SectionHead";

type ProjectsGalleryProps = {
  projects: HomeProject[];
  /** Closing "All projects" card. */
  end: { href: string; desc: string };
};

/**
 * Selected work (section.xw#projects): a horizontal track (.hst) that HomeMotion maps to vertical scroll.
 */
export default function ProjectsGallery({ projects, end }: ProjectsGalleryProps) {
  const total = projects.length;
  return (
    <section className="xw" id="projects" aria-label="Selected work">
      <SectionHead
        title={
          <>
            Work that
            <br />
            <em>holds up.</em>
          </>
        }
        caption={
          <>
            {`Selected work · ${pad2(total)} projects`}
            <br />
            2022 – 2025
          </>
        }
        href="/work"
        linkLabel="All projects"
      />
      <div className="hs">
        <div className="hsp">
          <div className="hsb">
            <p className="xlab">
              <span>+</span> Scroll to browse
            </p>
            <span className="hsl" aria-hidden="true">
              <i></i>
            </span>
            <p className="hsn" aria-live="polite">
              <b>01</b>
              {` / ${pad2(total)}`}
            </p>
          </div>
          <div className="hst">
            {projects.map((p, i) => (
              <ProjectCard key={p.url} project={p} index={i} total={total} />
            ))}
            <Link className="hc hce" href={end.href}>
              <span className="hceo">
                <Icon name="r" size={16} className="" />
              </span>
              <span className="hct">
                All
                <br />
                projects
              </span>
              <span className="hcd">{end.desc}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
