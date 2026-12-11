"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The .sp4 strip: the panel under the mouse (or with focus) gets the "on" class. */
export default function ServicePanelList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const P = Array.from(el.querySelectorAll<HTMLElement>(".sp"));
    if (!P.length) return;
    const set = (p: HTMLElement) => P.forEach((q) => q.classList.toggle("on", q === p));
    const offs = P.map((p) => {
      const enter = (e: PointerEvent) => {
        if (e.pointerType === "mouse") set(p);
      };
      const focus = () => set(p);
      p.addEventListener("pointerenter", enter);
      p.addEventListener("focus", focus);
      return () => {
        p.removeEventListener("pointerenter", enter);
        p.removeEventListener("focus", focus);
      };
    });
    return () => offs.forEach((off) => off());
  }, []);

  return (
    <div className="sp4" ref={ref}>
      {children}
    </div>
  );
}
