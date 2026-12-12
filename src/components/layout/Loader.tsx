"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { markLoaderDone, startLoader } from "@/components/runtime/loader-state";

const MIN = 1400; /* never faster than this (ms) */
const MAXW = 20000; /* safety net: never hang longer than this on a broken network (ms) */

/**
 * Full-screen loader (#ldr): percentage, ring, bar, then the shutter exit. Shown on every page: the root
 * layout remounts it (keyed by pathname) on each navigation. It forces every <img> on the page to load
 * (lazy ones included) and only closes once all of them are downloaded and decoded, plus the fonts.
 * Adds class "ldg" to <html> while loading.
 */
export default function Loader() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const value = useRef<HTMLSpanElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const bar = useRef<HTMLElement>(null);

  /* register before other layout effects (SiteRuntime) ask onLoaderDone(); layout effects run in tree order */
  useLayoutEffect(() => {
    startLoader();
  }, []);

  useEffect(() => {
    const R = document.documentElement;
    const L = root.current;
    const V = value.current;
    const C = ring.current;
    const B = bar.current;
    if (!L || !V || !C || !B) return;
    R.classList.add("ldg");

    let shown = 0;
    let done = false;
    let fontsOk = !document.fonts;
    let domOk = false;
    let imgs: HTMLImageElement[] = [];
    let loaded = 0;
    let raf = 0;
    let t1 = 0;
    let t2 = 0;
    let alive = true;
    const t0 = performance.now();
    let lt = t0;
    const unbind: (() => void)[] = [];

    /* Every image on the page, plus images only used from CSS (e.g. the portrait mask). */
    const CSS_IMAGES = [...document.querySelectorAll<HTMLImageElement>(".hxpic")].map((i) => i.currentSrc || i.src);
    const ready = (img: HTMLImageElement) =>
      (img.complete ? Promise.resolve() : new Promise<void>((res) => {
        const f = () => {
          img.removeEventListener("load", f);
          img.removeEventListener("error", f);
          res();
        };
        img.addEventListener("load", f);
        img.addEventListener("error", f);
        unbind.push(f);
      }))
        .then(() => (img.naturalWidth ? img.decode() : undefined))
        .catch(() => undefined)
        .then(() => {
          if (alive) loaded++;
        });
    const track = () => {
      const page = [...document.images].filter((i) => i.getAttribute("src"));
      /* lazy images would wait for scrolling: load them now so nothing appears after the loader */
      page.forEach((i) => {
        if (i.loading === "lazy") i.loading = "eager";
      });
      const extra = CSS_IMAGES.map((src) => {
        const i = new Image();
        i.src = src;
        return i;
      });
      imgs = [...page, ...extra];
      imgs.forEach(ready);
    };
    const onDom = () => {
      domOk = true;
      track();
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onDom);
    else onDom();
    document.fonts?.ready.then(() => {
      fontsOk = true;
    });

    const real = () => {
      if (!domOk) return 8;
      const ip = imgs.length ? Math.min(1, loaded / imgs.length) : 1;
      if (ip < 1 || !fontsOk) return Math.min(99, 10 + (fontsOk ? 10 : 0) + ip * 80);
      return 10 + (fontsOk ? 10 : 0) + ip * 80;
    };
    const tick = (now: number) => {
      if (!alive) return;
      const dt = Math.max(0, Math.min(0.25, (now - lt) / 1000));
      lt = now;
      let target = real();
      if (now - t0 > MAXW) target = 100;
      if (now < lt) lt = now;
      const cap = Math.min(100, ((now - t0) / MIN) * 100);
      shown += Math.max(dt * 22, (Math.min(target, cap) - shown) * (1 - Math.pow(0.002, dt)));
      shown = Math.max(0, Math.min(shown, target, cap));
      const n = Math.floor(shown);
      V.textContent = n + "%";
      C.setAttribute("stroke-dasharray", n + " 100");
      B.style.transform = "scaleX(" + shown / 100 + ")";
      L.setAttribute("aria-valuenow", String(n));
      if (n >= 100 && !done) {
        done = true;
        t1 = window.setTimeout(() => {
          setOut(true);
          R.classList.remove("ldg");
          markLoaderDone();
          t2 = window.setTimeout(() => setGone(true), 1200);
        }, 350);
      }
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      document.removeEventListener("DOMContentLoaded", onDom);
      unbind.forEach((fn) => fn());
      R.classList.remove("ldg");
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className={out ? "ldr out" : "ldr"}
      id="ldr"
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <div className="ldt">
        <p className="ldc">
          Sajjad Ahmad
          <br />
          Portfolio, WordPress &amp; Laravel
        </p>
        <svg className="ldo" viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="0,45 40,1 200,1" pathLength={1} />
        </svg>
        <span className="ldd" aria-hidden="true">
          <svg viewBox="0 0 34 34">
            <circle ref={ring} id="ldring" cx="17" cy="17" r="16" pathLength={100} strokeDasharray="0 100" />
          </svg>
        </span>
      </div>
      <p className="ldn">
        <span ref={value} id="ldv">
          0%
        </span>
      </p>
      <i ref={bar} className="ldbar" id="ldbar"></i>
    </div>
  );
}
