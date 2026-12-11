"use client";

import { useSyncExternalStore } from "react";
import { SITE } from "@/data/site";

const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: SITE.timeZone, hour: "2-digit", minute: "2-digit" });

/** Re-reads the time every 30 seconds, like the static site. */
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 30000);
  return () => clearInterval(id);
};
const read = () => fmt.format(new Date());

/** Current time in Islamabad (b#ctclock). Shows "--:--" until the page is live in the browser. */
export default function IslamabadClock() {
  const now = useSyncExternalStore(subscribe, read, () => "--:--");
  return <b id="ctclock">{now}</b>;
}
