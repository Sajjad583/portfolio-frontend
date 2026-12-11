/* Smooth open/close for <details> (ported from the "accordions" block of pages.js). */

const EASE = "cubic-bezier(.76,0,.24,1)";

type DetailsState = { anim: Animation | null; closing: boolean };
const state = new WeakMap<HTMLDetailsElement, DetailsState>();

/** Per-element state (the original kept it as d._a / d._closing). */
export const detailsState = (d: HTMLDetailsElement): DetailsState => {
  let s = state.get(d);
  if (!s) {
    s = { anim: null, closing: false };
    state.set(d, s);
  }
  return s;
};

/** Animate a <details> open or closed; dispatches "toggle" when the animation ends. */
export function animateDetails(d: HTMLDetailsElement, open: boolean) {
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const s = d.querySelector("summary");
  if (!s) return;
  const st = detailsState(d);
  if (st.anim) st.anim.cancel();
  const from = d.offsetHeight;
  if (open) d.open = true;
  const to = open ? d.scrollHeight : s.offsetHeight;
  if (reduced) {
    if (!open) d.open = false;
    return;
  }
  d.style.overflow = "hidden";
  const a = d.animate(
    { height: [`${from}px`, `${to}px`] },
    { duration: Math.min(650, 280 + Math.abs(to - from) * 0.6), easing: EASE },
  );
  st.anim = a;
  d.classList.toggle("opening", open);
  a.onfinish = () => {
    st.anim = null;
    d.style.overflow = "";
    d.classList.remove("opening");
    if (!open) d.open = false;
    d.dispatchEvent(new Event("toggle"));
  };
  a.oncancel = () => {
    d.style.overflow = "";
  };
}
