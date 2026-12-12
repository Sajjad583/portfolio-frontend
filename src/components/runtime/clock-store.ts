import { useSyncExternalStore } from "react";

type Clock = {
  subscribe: (fn: () => void) => () => void;
  getSnapshot: () => string;
  getServerSnapshot: () => string;
};

/** Site clock that ticks on an interval; text is "--:--" on the server and during hydration. */
function makeClock(timeZone: string, locale: string, opts: Intl.DateTimeFormatOptions, everyMs: number, placeholder: string): Clock {
  let value: string | null = null;
  const subscribers = new Set<() => void>();
  let timer = 0;
  const format = () => new Date().toLocaleTimeString(locale, { timeZone, ...opts });
  const subscribe = (fn: () => void) => {
    subscribers.add(fn);
    if (subscribers.size === 1) {
      value = format();
      timer = window.setInterval(() => {
        value = format();
        subscribers.forEach((s) => s());
      }, everyMs);
    }
    return () => {
      subscribers.delete(fn);
      if (!subscribers.size) window.clearInterval(timer);
    };
  };
  const getSnapshot = () => (value ??= format());
  const getServerSnapshot = () => placeholder;
  return { subscribe, getSnapshot, getServerSnapshot };
}

/** One shared store per clock kind and time zone (the zone comes from the site settings). */
const clocks = new Map<string, Clock>();
function clockFor(kind: "header" | "footer", timeZone: string): Clock {
  const id = `${kind}|${timeZone}`;
  let c = clocks.get(id);
  if (!c) {
    c =
      kind === "header"
        ? makeClock(timeZone, "en-GB", { hour: "2-digit", minute: "2-digit" }, 30000, "--:--")
        : makeClock(timeZone, "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }, 1000, "--:--:--");
    clocks.set(id, c);
  }
  return c;
}

/** Header clock (#nbclock): en-GB HH:MM, every 30 s. */
export function useHeaderClock(timeZone: string): string {
  const c = clockFor("header", timeZone);
  return useSyncExternalStore(c.subscribe, c.getSnapshot, c.getServerSnapshot);
}

/** Footer clock (#ftclock): en-US hh:mm:ss AM/PM, every second. */
export function useFooterClock(timeZone: string): string {
  const c = clockFor("footer", timeZone);
  return useSyncExternalStore(c.subscribe, c.getSnapshot, c.getServerSnapshot);
}
