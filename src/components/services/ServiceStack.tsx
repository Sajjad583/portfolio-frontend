"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animateDetails } from "./accordion";

type ServiceStackProps = {
  /** The service cards (`article.sx2`) */
  children: ReactNode;
};

/**
 * "Services in detail" section. Ported from pages.js:
 * - equal heights: on wide, tall-enough screens every `.sx2` gets the tallest card's height as min-height,
 *   so each card fully covers the one before (recomputed on load, resize and "What you get" toggle);
 * - "What you get" (`.sxd`) opens and closes with the smooth accordion animation.
 */
export default function ServiceStack({ children }: ServiceStackProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const C = Array.from(root.querySelectorAll<HTMLElement>(".sx2"));
    const mq = matchMedia("(min-width:901px) and (min-height:640px)");
    const eq = () => {
      C.forEach((c) => (c.style.minHeight = ""));
      if (!mq.matches) return;
      const h = Math.max(...C.map((c) => c.offsetHeight));
      C.forEach((c) => (c.style.minHeight = `${h}px`));
    };
    eq();
    window.addEventListener("load", eq);
    window.addEventListener("resize", eq);
    const details = Array.from(root.querySelectorAll<HTMLDetailsElement>(".sxd"));
    details.forEach((d) => d.addEventListener("toggle", eq));

    const offs = details.map((d) => {
      const summary = d.querySelector("summary");
      const onClick = (e: Event) => {
        e.preventDefault();
        animateDetails(d, !d.open);
      };
      summary?.addEventListener("click", onClick);
      return () => summary?.removeEventListener("click", onClick);
    });

    return () => {
      window.removeEventListener("load", eq);
      window.removeEventListener("resize", eq);
      details.forEach((d) => d.removeEventListener("toggle", eq));
      offs.forEach((off) => off());
      C.forEach((c) => (c.style.minHeight = ""));
    };
  }, []);

  return (
    <section className="pgs" aria-label="Services in detail" ref={ref}>
      {children}
    </section>
  );
}
