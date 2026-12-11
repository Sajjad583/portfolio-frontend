"use client";

import { useEffect, useRef } from "react";
import type { FaqItem } from "@/data/services";
import { animateDetails, detailsState } from "./accordion";

type FaqAccordionProps = {
  items: FaqItem[];
};

/** FAQ list (`.faq`): smooth accordion, only one item open at a time, the first one open on load. */
export default function FaqAccordion({ items }: FaqAccordionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    const D = Array.from(g.querySelectorAll("details"));
    D.forEach((d, i) => {
      d.open = i === 0;
    });
    const timers: number[] = [];
    const closeLater = (d: HTMLDetailsElement) => {
      timers.push(
        window.setTimeout(() => {
          detailsState(d).closing = false;
        }, 700),
      );
    };
    const offs = D.map((d) => {
      const summary = d.querySelector("summary");
      const onClick = (e: Event) => {
        e.preventDefault();
        const st = detailsState(d);
        const opening = !d.open || st.closing;
        if (opening) {
          D.forEach((o) => {
            if (o !== d && o.open) {
              detailsState(o).closing = true;
              animateDetails(o, false);
              closeLater(o);
            }
          });
          st.closing = false;
          animateDetails(d, true);
        } else {
          st.closing = true;
          animateDetails(d, false);
          closeLater(d);
        }
      };
      summary?.addEventListener("click", onClick);
      return () => summary?.removeEventListener("click", onClick);
    });
    return () => {
      offs.forEach((off) => off());
      timers.forEach((t) => clearTimeout(t));
      D.forEach((d) => detailsState(d).anim?.cancel());
    };
  }, []);

  return (
    <div className="faq" data-rvs ref={ref}>
      {items.map((it, i) => (
        <details key={it.q} open={i === 0}>
          <summary>
            {it.q}
            <i></i>
          </summary>
          <p>{it.a}</p>
        </details>
      ))}
    </div>
  );
}
