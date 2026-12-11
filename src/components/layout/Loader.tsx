"use client";

import { useEffect, useRef, useState } from "react";
import { claimLoader, markLoaderDone } from "@/components/runtime/loader-state";

const MIN = 1400; /* never faster than this (ms) */
const MAXW = 6000; /* give up waiting for assets after this (ms) */

/**
 * Full-screen loader (#ldr) of the home page: percentage, ring, bar, then the shutter exit.
 * Adds class "ldg" to <html> while loading. Only shown on a full page load of its route; on client-side
 * navigation it renders nothing and the loader counts as done (see onLoaderDone in @/components/runtime).
 */
export default function Loader() {
  const [show] = useState(claimLoader);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const value = useRef<HTMLSpanElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!show) {
      markLoaderDone();
      return;
    }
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

    const track = () => {
      imgs = [...document.images].filter((i) => i.loading !== "lazy");
      imgs.forEach((i) => {
        if (i.complete) loaded++;
        else {
          const f = () => {
            loaded++;
            i.removeEventListener("load", f);
            i.removeEventListener("error", f);
          };
          i.addEventListener("load", f);
          i.addEventListener("error", f);
          unbind.push(() => {
            i.removeEventListener("load", f);
            i.removeEventListener("error", f);
          });
        }
      });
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
      return 10 + (fontsOk ? 10 : 0) + ip * 80;
    };
    const tick = (now: number) => {
      if (!alive) return;
      const dt = Math.min(0.25, (now - lt) / 1000);
      lt = now;
      let target = real();
      if (now - t0 > MAXW) target = 100;
      const cap = Math.min(100, ((now - t0) / MIN) * 100);
      shown += Math.max(dt * 22, (Math.min(target, cap) - shown) * (1 - Math.pow(0.002, dt)));
      shown = Math.min(shown, target, cap);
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
  }, [show]);

  if (!show || gone) return null;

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
