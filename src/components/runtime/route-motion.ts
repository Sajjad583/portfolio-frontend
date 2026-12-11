import { ensureGsap, prefersReducedMotion } from "./gsap";
import { onLoaderDone } from "./loader-state";

/**
 * Per-page setup shared by every route (ported from site.js + pages.js):
 * page title split/fit/intro (.phn/.phw), section heading reveals (.xhead), stats reveal + count-up
 * (.sband .stats), principle panels entry (.sp4), CTA reveal (.xcta), scroll reveals ([data-rv], [data-rvs]).
 * `sectionReveals: false` skips .xhead / stats / .sp4 / .xcta (the home page animates those itself).
 * Returns a cleanup that kills every tween/ScrollTrigger and restores DOM text it rewrote.
 */
export function setupRouteMotion({ sectionReveals = true }: { sectionReveals?: boolean } = {}): () => void {
  const { gsap, ScrollTrigger } = ensureGsap();
  const RM = prefersReducedMotion();
  const undo: (() => void)[] = [];

  /* page title: split into letters and fit to the width */
  const pn = document.querySelector<HTMLElement>(".phn");
  const pw = pn?.querySelector<HTMLElement>(".phw");
  if (pn && pw) {
    if (!pw.querySelector(".phc2")) {
      const t = pw.textContent ?? "";
      pw.textContent = "";
      [...t].forEach((ch) => {
        const c = document.createElement("span");
        c.className = "phc2";
        c.textContent = ch;
        pw.append(c);
      });
      undo.push(() => {
        pw.textContent = t;
      });
    }
    const sup = pn.querySelector<HTMLElement>("sup");
    let alive = true;
    const fit = () => {
      if (!alive) return;
      pn.style.setProperty("--phs", "100px");
      const cs = getComputedStyle(pn);
      const av = pn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const need = pw.offsetWidth + (sup ? sup.offsetWidth * 1.4 : 0);
      pn.style.setProperty("--phs", Math.min(innerWidth * (innerWidth < 600 ? 0.34 : 0.3), (100 * av) / need).toFixed(2) + "px");
    };
    fit();
    addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    undo.push(() => {
      alive = false;
      removeEventListener("resize", fit);
    });
  }

  const ctx = gsap.context(() => {
    if (RM) return;
    /* section headings */
    if (sectionReveals) gsap.utils.toArray<HTMLElement>(".xhead").forEach((h) => {
      gsap.from(h.children, { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: h, start: "top 85%", once: true } });
    });
    /* stats + count-up */
    const st = sectionReveals ? document.querySelector<HTMLElement>(".sband .stats") : null;
    if (st) {
      gsap.from(st.children, { y: 40, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: st, start: "top 85%", once: true } });
      st.querySelectorAll<HTMLElement>("dd:not(.sm)").forEach((d) => {
        const orig = d.textContent ?? "";
        const m = orig.match(/^(\d+)(.*)$/);
        if (!m) return;
        const o = { v: 0 };
        undo.push(() => {
          d.textContent = orig;
        });
        gsap.to(o, {
          v: +m[1],
          duration: 1.6,
          ease: "power2.out",
          snap: { v: 1 },
          onUpdate: () => {
            d.textContent = o.v + m[2];
          },
          scrollTrigger: { trigger: st, start: "top 85%", once: true },
        });
      });
    }
    /* principle panels */
    const sp = sectionReveals ? document.querySelector<HTMLElement>(".sp4") : null;
    if (sp) gsap.from(sp.children, { y: 80, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: sp, start: "top 85%", once: true } });
    /* contact CTA */
    const cta = sectionReveals ? document.querySelector<HTMLElement>(".xcta") : null;
    if (cta) {
      const g = cta.querySelector(".xgiant");
      gsap.from(cta.querySelectorAll(".xbar .xlab,.xctop>*"), { y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: cta, start: "top 80%", once: true } });
      if (g) gsap.from(g, { yPercent: 40, autoAlpha: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: g, start: "top 95%", once: true } });
    }
    /* page title intro */
    if (pn) {
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .from(".phn .phc2", { yPercent: 115, duration: 1.3, stagger: 0.045 })
        .from(".phs>*", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, "-=1.05")
        .from(".phb li", { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, "-=.8");
      /* play when the page loader opens, so the intro is not hidden behind it */
      undo.push(onLoaderDone(() => tl.play()));
    }
    /* scroll reveals */
    gsap.utils.toArray<HTMLElement>("[data-rv]").forEach((el) =>
      gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
    );
    gsap.utils.toArray<HTMLElement>("[data-rvs]").forEach((el) =>
      gsap.from(el.children, { y: 50, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 85%", once: true } }),
    );
  });

  ScrollTrigger.refresh();

  return () => {
    ctx.revert();
    undo.reverse().forEach((fn) => fn());
  };
}
