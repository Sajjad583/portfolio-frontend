import { useSyncExternalStore } from "react";
import { SITE } from "@/data/site";

/** Islamabad clock that ticks on an interval; text is "--:--" on the server and during hydration. */
function makeClock(locale: string, opts: Intl.DateTimeFormatOptions, everyMs: number, placeholder: string) {
  let value: string | null = null;
  const subscribers = new Set<() => void>();
  let timer = 0;
  const format = () => new Date().toLocaleTimeString(locale, { timeZone: SITE.timeZone, ...opts });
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

const header = makeClock("en-GB", { hour: "2-digit", minute: "2-digit" }, 30000, "--:--");
const footer = makeClock("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }, 1000, "--:--:--");

/** Header clock (#nbclock): en-GB HH:MM, every 30 s. */
export function useHeaderClock(): string {
  return useSyncExternalStore(header.subscribe, header.getSnapshot, header.getServerSnapshot);
}

/** Footer clock (#ftclock): en-US hh:mm:ss AM/PM, every second. */
export function useFooterClock(): string {
  return useSyncExternalStore(footer.subscribe, footer.getSnapshot, footer.getServerSnapshot);
}
