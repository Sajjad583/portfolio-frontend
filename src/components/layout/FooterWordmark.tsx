"use client";

import { useEffect, useRef } from "react";
import { ensureGsap, prefersReducedMotion } from "@/components/runtime/gsap";

/** Giant site name (e.g. "Sajjad Ahmad") at the bottom of the footer (.fwm): fitted to the width, letters rise on scroll. */
export default function FooterWordmark({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const words = name.split(" ");

  useEffect(() => {
    const w = ref.current;
    if (!w) return;
    const W = [...w.querySelectorAll<HTMLElement>(".fww")];
    let alive = true;
    const fit = () => {
      if (!alive) return;
      w.style.setProperty("--fws", "100px");
      const cs = getComputedStyle(w);
      const avail = w.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const need = W.reduce((a, x) => a + x.scrollWidth, 0) * 1.08;
      w.style.setProperty("--fws", Math.min(360, (100 * avail) / need).toFixed(2) + "px");
    };
    fit();
    addEventListener("resize", fit);
    document.fonts?.ready.then(fit);

    const unbind: (() => void)[] = [];
    let revert = () => {};
    if (!prefersReducedMotion()) {
      const { gsap } = ensureGsap();
      const ctx = gsap.context(() => {
        gsap.fromTo(
          w.querySelectorAll(".fwc"),
          { yPercent: 105 },
          { yPercent: 0, ease: "none", stagger: 0.04, scrollTrigger: { trigger: w, start: "top bottom", end: "bottom bottom", scrub: 0.8 } },
        );
      });
      const letters = [...w.querySelectorAll<HTMLElement>(".fwc>i")];
      if (matchMedia("(hover:hover)").matches)
        letters.forEach((i) => {
          const c = i.parentElement;
          if (!c) return;
          const enter = () => gsap.to(i, { yPercent: -27, color: "rgba(33,33,33,.55)", duration: 0.55, ease: "expo.out", overwrite: true });
          const leave = () => gsap.to(i, { yPercent: 0, color: "", duration: 0.9, ease: "elastic.out(1,.5)", overwrite: true });
          c.addEventListener("pointerenter", enter);
          c.addEventListener("pointerleave", leave);
          unbind.push(() => {
            c.removeEventListener("pointerenter", enter);
            c.removeEventListener("pointerleave", leave);
          });
        });
      revert = () => {
        gsap.killTweensOf(letters);
        gsap.set(letters, { clearProps: "transform,color" });
        ctx.revert();
      };
    }

    return () => {
      alive = false;
      removeEventListener("resize", fit);
      unbind.forEach((fn) => fn());
      revert();
    };
  }, [name]);

  return (
    <div ref={ref} className="fwm" aria-hidden="true">
      {words.map((word) => (
        <span key={word} className="fww">
          {[...word].map((ch, k) => (
            <span key={k} className="fwc">
              <i>{ch}</i>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
