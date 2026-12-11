"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project, WorkFilter } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import WorkFilters from "./WorkFilters";

gsap.registerPlugin(ScrollTrigger);

/**
 * Filter bar + project grid (ported from the "work filters" block of pages.js):
 * pressed state via aria-pressed, `.flt` on the grid when filtered, non-matching cards get `hidden`,
 * matching cards fade/slide in, then ScrollTrigger refreshes.
 */
export default function WorkBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  /** Bumped on every click so re-clicking the pressed filter replays the animation, like the original. */
  const [clicks, setClicks] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const select = (f: WorkFilter) => {
    setFilter(f);
    setClicks((n) => n + 1);
  };

  useEffect(() => {
    if (clicks === 0 || !gridRef.current) return;
    const show = Array.from(gridRef.current.querySelectorAll<HTMLElement>(".wc")).filter((c) => !c.hidden);
    const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let tween: gsap.core.Tween | null = null;
    if (!reduced && show.length) {
      tween = gsap.fromTo(
        show,
        { y: 40, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out", stagger: 0.07, clearProps: "transform,opacity,visibility" },
      );
    }
    ScrollTrigger.refresh();
    return () => {
      tween?.kill();
    };
  }, [clicks]);

  return (
    <>
      <WorkFilters projects={projects} active={filter} onSelect={select} />
      <div className={filter !== "all" ? "wkg flt" : "wkg"} ref={gridRef}>
        {projects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            index={i}
            total={projects.length}
            hidden={filter !== "all" && !p.cat.includes(filter)}
          />
        ))}
      </div>
    </>
  );
}
