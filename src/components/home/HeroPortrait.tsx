"use client";
/* eslint-disable @next/next/no-img-element -- the hero CSS targets this exact <img> */

import { useEffect, useRef } from "react";

const CURSOR_SVG =
  '<svg viewBox="0 0 92 92"><defs><path id="hxcp" d="M46 46m-34 0a34 34 0 1 1 68 0a34 34 0 1 1-68 0"/></defs><g class="rim"><text font-family="Archivo,sans-serif" font-size="9.2" font-weight="600" letter-spacing="2.6" fill="currentColor"><textPath href="#hxcp">READ MY MIND · READ MY MIND · </textPath></text></g><circle cx="46" cy="46" r="23" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="46" cy="46" r="3.5" fill="currentColor"/></svg>';

type HeroPortraitProps = {
  src: string;
  width: number;
  height: number;
  /** Lines typed into the thought bubble. */
  thoughts: readonly string[];
};

/**
 * The floating portrait in the hero (.hxdev.hxpd > .hxfl.hxpt) with its thought bubble and the
 * "READ MY MIND" cursor.
 */
export default function HeroPortrait({ src, width, height, thoughts }: HeroPortraitProps) {
  const ptRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const outRef = useRef<HTMLParagraphElement>(null);

  /* thought bubble: shuffle bag + typewriter; keeps cycling while hovered, tap toggles on touch */
  useEffect(() => {
    const p = ptRef.current,
      img = imgRef.current,
      out = outRef.current;
    if (!p || !img || !out || !thoughts.length) return;
    const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const HOV = matchMedia("(hover:hover)").matches;
    let bag: number[] = [],
      last = -1,
      timer = 0,
      hide = 0,
      cyc = 0;

    const next = () => {
      if (!bag.length) {
        bag = thoughts.map((_, i) => i).sort(() => Math.random() - 0.5);
        if (bag[0] === last) bag.push(bag.shift() as number);
      }
      last = bag.shift() as number;
      return last;
    };
    const later = (s: string) => {
      clearTimeout(cyc);
      if (HOV && p.classList.contains("on"))
        cyc = window.setTimeout(() => {
          if (p.classList.contains("on")) type(thoughts[next()]);
        }, 3200 + s.length * 45);
    };
    const type = (s: string) => {
      clearTimeout(timer);
      p.classList.remove("done");
      out.textContent = "";
      if (RM) {
        out.textContent = s;
        p.classList.add("done");
        later(s);
        return;
      }
      let i = 0;
      const step = () => {
        out.textContent = s.slice(0, ++i);
        if (i < s.length) {
          const ch = s[i - 1];
          timer = window.setTimeout(step, /[.,?!]/.test(ch) ? 160 + Math.random() * 120 : 18 + Math.random() * 34);
        } else {
          p.classList.add("done");
          later(s);
        }
      };
      timer = window.setTimeout(step, 260);
    };
    const show = () => {
      clearTimeout(hide);
      p.classList.add("on");
      type(thoughts[next()]);
    };
    const off = () => {
      clearTimeout(timer);
      clearTimeout(hide);
      clearTimeout(cyc);
      p.classList.remove("on", "done");
    };
    const tap = () => {
      if (p.classList.contains("on")) {
        off();
        return;
      }
      show();
      hide = window.setTimeout(off, 7000);
    };

    if (HOV) {
      img.addEventListener("mouseenter", show);
      img.addEventListener("mouseleave", off);
    } else img.addEventListener("click", tap);

    return () => {
      off();
      out.textContent = "";
      img.removeEventListener("mouseenter", show);
      img.removeEventListener("mouseleave", off);
      img.removeEventListener("click", tap);
    };
  }, [thoughts]);

  /* "READ MY MIND" cursor: spring-follows the pointer over the portrait (fine pointers only) */
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const c = document.createElement("div");
    c.className = "hxcur";
    c.setAttribute("aria-hidden", "true");
    c.innerHTML = CURSOR_SVG;
    document.body.appendChild(c);
    let x = -200,
      y = -200,
      tx = -200,
      ty = -200,
      s = 0.3,
      ts = 0.3,
      raf = 0;
    const loop = () => {
      const k = RM ? 1 : 0.2;
      x += (tx - x) * k;
      y += (ty - y) * k;
      s += (ts - s) * (RM ? 1 : 0.16);
      c.style.transform = "translate3d(" + x + "px," + y + "px,0) scale(" + s.toFixed(3) + ")";
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ts - s) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const enter = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (c.classList.contains("on") === false) {
        x = tx;
        y = ty;
      }
      ts = 1;
      c.classList.add("on");
      go();
    };
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      go();
    };
    const down = () => {
      ts = 0.82;
      go();
    };
    const up = () => {
      ts = 1;
      go();
    };
    const leave = () => {
      ts = 0.3;
      c.classList.remove("on");
      go();
    };
    img.addEventListener("mouseenter", enter);
    img.addEventListener("mousemove", move);
    img.addEventListener("mousedown", down);
    img.addEventListener("mouseup", up);
    img.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      img.removeEventListener("mouseenter", enter);
      img.removeEventListener("mousemove", move);
      img.removeEventListener("mousedown", down);
      img.removeEventListener("mouseup", up);
      img.removeEventListener("mouseleave", leave);
      c.remove();
    };
  }, []);

  return (
    <div className="hxdev hxpd" aria-hidden="true">
      <div className="hxfl hxpt" ref={ptRef}>
        <img
          ref={imgRef}
          className="hxpic"
          src={src}
          alt=""
          width={width}
          height={height}
          decoding="async"
          fetchPriority="high"
        />
        <span className="hxshine" style={{ WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }}></span>
        <div className="hxth">
          <span className="hxth-k">
            Thinking<i></i>
            <i></i>
            <i></i>
          </span>
          <p className="hxth-t" ref={outRef}></p>
        </div>
      </div>
    </div>
  );
}
