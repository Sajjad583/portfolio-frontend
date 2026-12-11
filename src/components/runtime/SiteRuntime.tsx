"use client";

/*
 * SiteRuntime — shared client behaviour of the static site (assets/site.js + assets/pages.js), mounted once
 * in the root layout. Renders nothing.
 *
 * Once per session (mount):
 *   - registers GSAP ScrollTrigger (once) and creates Lenis (lerp .1, smoothWheel, anchors offset -70),
 *     driven by gsap.ticker, synced with ScrollTrigger.update; skipped with prefers-reduced-motion.
 *   - stops Lenis while <html> has class "ldg" (loader) or style overflow:hidden (menu open).
 *   - a[href="#"] (e.g. footer .totop) scrolls to top (Lenis 1.4 s, or native smooth scroll).
 *   - ScrollTrigger.refresh() on window load.
 * On every route (usePathname): closes the menu, scrolls to top / to the #hash (not on back/forward), and runs
 *   setupRouteMotion() (title split + fit + intro, [data-rv], [data-rvs]; plus .xhead, .sband .stats count-up, .sp4,
 *   .xcta on inner pages only — HomeMotion handles those on "/"),
 *   then ScrollTrigger.refresh(). Everything is reverted on route change.
 * Header hide/solid, scrollbar, clocks, menu, footer map and footer wordmark live in their own layout components.
 *
 * Public API for other components — import from "@/components/runtime":
 *   ensureGsap(): { gsap, ScrollTrigger }  registers ScrollTrigger once; always use this (or the re-exported
 *                                           gsap / ScrollTrigger after calling it) instead of registering again.
 *   prefersReducedMotion(): boolean
 *   getLenis(): Lenis | null                current Lenis instance (null with reduced motion / before mount);
 *                                           also assigned to window.lenis while it exists.
 *   useLenis(): Lenis | null                same, as a React hook that updates when Lenis is created.
 *   onLoaderDone(cb): () => void            runs cb when the page <Loader/> starts its exit (when "ldg" leaves
 *                                           <html>), or immediately if no loader is pending (other routes,
 *                                           client-side navigation back to "/"). Returns an unsubscribe.
 *   isLoaderDone(): boolean
 *   openMenu() / closeMenu(back = true) / isMenuOpen() / useMenuOpen()
 *
 * Effect order note: page components' effects run before SiteRuntime's (it is the last child of <body>),
 * so ScrollTriggers created by a page in useEffect/useLayoutEffect are included in the refresh done here.
 */

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ensureGsap, prefersReducedMotion } from "./gsap";
import { getLenis, setLenis } from "./lenis-store";
import { closeMenu } from "./menu-store";
import { setupRouteMotion } from "./route-motion";
import "./loader-state"; /* captures the boot path during the initial page load */

export default function SiteRuntime() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const fromHistory = useRef(false);

  /* one-time: Lenis + GSAP, global click helpers */
  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsap();
    const R = document.documentElement;
    const cleanups: (() => void)[] = [];

    if (!prefersReducedMotion()) {
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -70 } });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      const sync = () => {
        if (R.classList.contains("ldg") || R.style.overflow === "hidden") lenis.stop();
        else lenis.start();
      };
      const mo = new MutationObserver(sync);
      mo.observe(R, { attributes: true, attributeFilter: ["class", "style"] });
      sync();
      setLenis(lenis);
      /* also exposed as window.lenis for page scripts that expect the original global */
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
      cleanups.push(() => {
        mo.disconnect();
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        setLenis(null);
        delete (window as unknown as { lenis?: Lenis }).lenis;
        lenis.destroy();
      });
    }

    /* a[href="#"] → back to top */
    const toTop = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#"]');
      if (!a) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { duration: 1.4 });
      else scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", toTop, true);

    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState !== "complete") addEventListener("load", onLoad);

    const onPop = () => {
      fromHistory.current = true;
    };
    addEventListener("popstate", onPop);

    return () => {
      document.removeEventListener("click", toTop, true);
      removeEventListener("load", onLoad);
      removeEventListener("popstate", onPop);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  /* every route: close menu, scroll like a fresh page load, page motion */
  useLayoutEffect(() => {
    closeMenu(false);
    const isNewRoute = lastPath.current !== null && lastPath.current !== pathname;
    lastPath.current = pathname;
    if (!isNewRoute) {
      /* initial page load (or StrictMode re-run): the browser already placed the scroll */
    } else if (fromHistory.current) {
      fromHistory.current = false;
    } else {
      const lenis = getLenis();
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el) {
        if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
        else el.scrollIntoView();
      } else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else scrollTo(0, 0);
    }
    /* on "/" the home page (HomeMotion) animates headings, stats, .sp4 and the CTA itself */
    return setupRouteMotion({ sectionReveals: pathname !== "/" });
  }, [pathname]);

  return null;
}
