"use client";

import { useEffect, useRef } from "react";
import { getLenis } from "@/components/runtime/lenis-store";

/** Custom page scrollbar (".sbar"): follows the scroll, can be dragged or clicked. */
export default function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sb = ref.current;
    const th = sb?.firstElementChild as HTMLElement | null;
    if (!sb || !th) return;
    const R = document.documentElement;
    let H = 0;
    let tH = 0;
    let max = 0;
    let idle = 0;
    const pos = () => {
      th.style.transform = "translateY(" + (max ? (scrollY / max) * (H - tH) : 0) + "px)";
    };
    const geo = () => {
      const vh = innerHeight;
      const dh = R.scrollHeight;
      max = Math.max(0, dh - vh);
      H = sb.clientHeight;
      tH = Math.max(44, (H * vh) / dh);
      th.style.height = tH + "px";
      sb.style.display = max > 0 ? "" : "none";
      pos();
    };
    const to = (y: number, smooth?: boolean) => {
      y = Math.max(0, Math.min(max, y));
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { immediate: !smooth });
      else scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    };
    const onScroll = () => {
      pos();
      sb.classList.add("on");
      clearTimeout(idle);
      idle = window.setTimeout(() => sb.classList.remove("on"), 900);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", geo);
    const ro = new ResizeObserver(geo);
    ro.observe(document.body);
    geo();

    let sy = 0;
    let ss = 0;
    const down = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      th.setPointerCapture(e.pointerId);
      sy = e.clientY;
      ss = scrollY;
      sb.classList.add("drag");
    };
    const move = (e: PointerEvent) => {
      if (!sb.classList.contains("drag")) return;
      to(ss + ((e.clientY - sy) * max) / Math.max(1, H - tH));
    };
    const up = () => sb.classList.remove("drag");
    const track = (e: PointerEvent) => {
      if (e.target !== sb) return;
      const r = sb.getBoundingClientRect();
      to(((e.clientY - r.top - tH / 2) / Math.max(1, H - tH)) * max, true);
    };
    th.addEventListener("pointerdown", down);
    th.addEventListener("pointermove", move);
    th.addEventListener("pointerup", up);
    th.addEventListener("lostpointercapture", up);
    sb.addEventListener("pointerdown", track);

    return () => {
      clearTimeout(idle);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", geo);
      ro.disconnect();
      th.removeEventListener("pointerdown", down);
      th.removeEventListener("pointermove", move);
      th.removeEventListener("pointerup", up);
      th.removeEventListener("lostpointercapture", up);
      sb.removeEventListener("pointerdown", track);
    };
  }, []);

  return (
    <div ref={ref} className="sbar" aria-hidden="true">
      <i></i>
    </div>
  );
}
