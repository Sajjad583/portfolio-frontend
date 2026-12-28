"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Home-only behaviour ported from the static index.html / assets/site.js:
 * giant-name fit (--hxs), portrait scale vars (--kl/--kp), .xrows reveal + .xpv hover preview,
 * hero GSAP (float, pointer tilt), the project gallery (horizontal track on vertical scroll),
 * and the heading / stats / services / CTA reveals. Lenis lives in the shared runtime.
 */
export default function HomeMotion() {
  /* fit the giant name to the hero width */
  useEffect(() => {
    const hn = document.querySelector<HTMLElement>(".hxn");
    if (!hn) return;
    const W = Array.from(hn.querySelectorAll<HTMLElement>(".hxw"));
    let alive = true;
    const fit = () => {
      hn.style.setProperty("--hxs", "100px");
      const one = innerWidth > 700,
        cs = getComputedStyle(hn),
        avail = hn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const need = one
        ? W.reduce((a, w) => a + w.scrollWidth, 0) + 30
        : Math.max(...W.map((w) => w.scrollWidth)) * 1.06;
      hn.style.setProperty("--hxs", Math.min(one ? 320 : 240, (100 * avail) / need).toFixed(2) + "px");
      const hero = hn.closest<HTMLElement>(".hx");
      const stage = hero?.querySelector<HTMLElement>(".hxstage");
      const band = hero?.querySelector<HTMLElement>(".hxband");
      /* measured after the new size is applied: from the bottom of the stage down to the dark band */
      if (stage && band) hero?.style.setProperty("--hxnh", band.offsetTop - stage.offsetTop - stage.offsetHeight + "px");
    };
    fit();
    addEventListener("resize", fit);
    document.fonts?.ready.then(() => {
      if (alive) fit();
    });
    return () => {
      alive = false;
      removeEventListener("resize", fit);
    };
  }, []);

  /* portrait scale variables; .hxim / .hxc2 sync with the gallery screenshots */
  useEffect(() => {
    const G = document.querySelectorAll<HTMLImageElement>(".hc .hci");
    document.querySelectorAll<HTMLImageElement>(".hxim").forEach((im) => {
      const g = G[Number(im.dataset.from)];
      if (g) im.src = g.currentSrc || g.src;
    });
    const src = G[0] && (G[0].currentSrc || G[0].src),
      IW = 900,
      IH = 446;
    if (src)
      document.querySelectorAll<HTMLElement>(".hxc2").forEach((el) => {
        const [x, y, w, h] = (el.dataset.c ?? "").split(",").map(Number);
        el.style.backgroundImage = 'url("' + src + '")';
        el.style.aspectRatio = w + "/" + h;
        el.style.backgroundSize = (IW / w) * 100 + "% auto";
        el.style.backgroundPosition = (x / (IW - w)) * 100 + "% " + (y / (IH - h)) * 100 + "%";
      });
    const dev = document.querySelector<HTMLElement>(".hxdev");
    const fl = dev?.querySelector<HTMLElement>(".hxfl");
    if (!dev || !fl) return;
    const fit = () => {
      const w = fl.clientWidth;
      dev.style.setProperty("--kl", (w / 740).toFixed(4));
      dev.style.setProperty("--kp", ((w * 0.22) / 428).toFixed(4));
    };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  /* .xrows: reveal rows on scroll, floating image preview on hover */
  useEffect(() => {
    const H = matchMedia("(hover:hover) and (min-width:701px)");
    const ios: IntersectionObserver[] = [];
    document.querySelectorAll<HTMLElement>(".xrows").forEach((l) => {
      l.classList.add("xready");
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.2 },
      );
      l.querySelectorAll(".xr").forEach((r) => io.observe(r));
      ios.push(io);
    });
    const pv = document.createElement("div");
    pv.className = "xpv";
    pv.setAttribute("aria-hidden", "true");
    const pi = new Image();
    pi.alt = "";
    pv.append(pi);
    document.body.append(pv);
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      raf = 0;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      pv.style.left = x + "px";
      pv.style.top = y + "px";
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const offs: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>(".xw .xr").forEach((r) => {
      const im = r.querySelector<HTMLImageElement>(".xi");
      const enter = (e: PointerEvent) => {
        if (!H.matches || !im) return;
        pi.src = im.src;
        if (!pv.classList.contains("on")) {
          x = tx = e.clientX;
          y = ty = e.clientY;
          pv.style.left = x + "px";
          pv.style.top = y + "px";
        }
        pv.classList.add("on");
      };
      const move = (e: PointerEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!raf) raf = requestAnimationFrame(loop);
      };
      const leave = () => pv.classList.remove("on");
      r.addEventListener("pointerenter", enter);
      r.addEventListener("pointermove", move);
      r.addEventListener("pointerleave", leave);
      offs.push(() => {
        r.removeEventListener("pointerenter", enter);
        r.removeEventListener("pointermove", move);
        r.removeEventListener("pointerleave", leave);
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      ios.forEach((io) => io.disconnect());
      offs.forEach((off) => off());
      pv.remove();
    };
  }, []);

  /* GSAP: hero, project gallery, section reveals */
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const restore: (() => void)[] = [];

    const ctx = gsap.context(() => {
      /* hero intro (built, then jumped to its end: the loader shutter is the only reveal) */
      const hero = document.querySelector<HTMLElement>(".hx");
      if (hero) {
        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        tl.from(".hxn .hxc", { yPercent: 115, duration: 1.3, stagger: 0.035 })
          .from(".hx .hxf", { y: 26, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "power3.out" }, "-=1")
          .from(".hxb li", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, "-=.8")
          .from(".hxdev", { yPercent: -40, rotation: -10, autoAlpha: 0, duration: 1.6, ease: "expo.out" }, 0.15);
        gsap.to(".hxfl", { y: -12, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        /* device leans toward the pointer */
        mm.add("(hover:hover) and (min-width:701px)", () => {
          const d = hero.querySelector<HTMLElement>(".hxdev");
          if (!d) return;
          gsap.set(d, { transformPerspective: 1600 });
          const rx = gsap.quickTo(d, "rotationX", { duration: 1, ease: "power3" }),
            ry = gsap.quickTo(d, "rotationY", { duration: 1, ease: "power3" });
          const mv = (e: PointerEvent) => {
            const r = hero.getBoundingClientRect();
            rx(((e.clientY - r.top) / r.height - 0.5) * -8);
            ry(((e.clientX - r.left) / r.width - 0.5) * 10);
          };
          hero.addEventListener("pointermove", mv);
          return () => hero.removeEventListener("pointermove", mv);
        });
        tl.progress(1).kill();
      }

      /* project gallery: horizontal track mapped to vertical scroll */
      const hs = document.querySelector<HTMLElement>(".hs");
      const tr = hs?.querySelector<HTMLElement>(".hst");
      const bar = hs?.querySelector<HTMLElement>(".hsl i");
      const num = hs?.querySelector<HTMLElement>(".hsn b");
      const lab = hs?.querySelector<HTMLElement>(".hsb .xlab");
      if (hs && tr && bar && num && lab) {
        const C = Array.from(tr.querySelectorAll<HTMLElement>(".hc:not(.hce)")),
          imgs = C.map((c) => c.querySelector<HTMLImageElement>(".hci"));
        let last = -1;
        const setN = (i: number) => {
          if (i !== last) {
            last = i;
            num.textContent = String(i + 1).padStart(2, "0");
          }
        };
        const count = () => {
          const vw = innerWidth;
          let best = 0;
          C.forEach((c, i) => {
            if (c.getBoundingClientRect().left < vw * 0.4) best = i;
          });
          setN(best);
        };
        mm.add("(min-width:0px)", () => {
          lab.textContent = "Scroll to browse";
          const dist = () => Math.max(0, tr.scrollWidth - innerWidth);
          hs.style.height = dist() + innerHeight + "px";
          const onR = () => {
            hs.style.height = dist() + innerHeight + "px";
          };
          ScrollTrigger.addEventListener("refreshInit", onR);
          const move = gsap.to(tr, {
            x: () => -dist(),
            ease: "none",
            onUpdate: function (this: gsap.core.Tween) {
              gsap.set(bar, { scaleX: this.progress() });
              count();
            },
            scrollTrigger: { trigger: hs, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
          });
          C.forEach((c, i) => {
            const f = c.querySelector<HTMLElement>(".hcf"),
              im = imgs[i];
            if (f && c.offsetLeft > innerWidth)
              gsap.fromTo(
                f,
                { clipPath: "inset(0% 0% 0% 100%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  ease: "none",
                  scrollTrigger: { trigger: c, containerAnimation: move, start: "left 100%", end: "left 60%", scrub: true },
                },
              );
            if (im && im.parentNode)
              gsap.fromTo(
                im.parentNode,
                { "--px": "6%" },
                {
                  "--px": "-6%",
                  ease: "none",
                  scrollTrigger: { trigger: c, containerAnimation: move, start: "left right", end: "right left", scrub: true },
                },
              );
          });
          return () => {
            ScrollTrigger.removeEventListener("refreshInit", onR);
            hs.style.height = "";
            gsap.set(tr, { clearProps: "transform" });
            gsap.set(bar, { clearProps: "transform" });
          };
        });
        count();
      }

      /* section headings, stats, services, CTA */
      gsap.utils.toArray<HTMLElement>(".xhead").forEach((h) => {
        gsap.from(h.children, {
          y: 60,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: h, start: "top 85%", once: true },
        });
      });
      const st = document.querySelector<HTMLElement>(".sband .stats");
      if (st) {
        gsap.from(st.children, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: st, start: "top 85%", once: true },
        });
        st.querySelectorAll<HTMLElement>("dd:not(.sm)").forEach((d) => {
          const text = d.textContent ?? "";
          const m = text.match(/^(\d+)(.*)$/);
          if (!m) return;
          restore.push(() => {
            d.textContent = text;
          });
          const o = { v: 0 };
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
      const sp = document.querySelector<HTMLElement>(".sp4");
      if (sp)
        gsap.from(sp.children, {
          y: 80,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sp, start: "top 85%", once: true },
        });
      const cta = document.querySelector<HTMLElement>(".xcta");
      if (cta) {
        const g = cta.querySelector<HTMLElement>(".xgiant");
        gsap.from(cta.querySelectorAll(".xbar .xlab,.xctop>*"), {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: cta, start: "top 80%", once: true },
        });
        if (g)
          gsap.from(g, {
            yPercent: 40,
            autoAlpha: 0,
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: g, start: "top 95%", once: true },
          });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    let raf = 0;
    if (document.readyState === "complete") raf = requestAnimationFrame(refresh);
    else addEventListener("load", refresh);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("load", refresh);
      mm.revert();
      ctx.revert();
      restore.forEach((r) => r());
    };
  }, []);

  return null;
}
