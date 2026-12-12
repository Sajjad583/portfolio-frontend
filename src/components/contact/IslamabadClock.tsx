"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/** Re-reads the time every 30 seconds, like the static site. */
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 30000);
  return () => clearInterval(id);
};

/** Current time in Islamabad (b#ctclock). Shows "--:--" until the page is live in the browser. */
export default function IslamabadClock({ timeZone }: { timeZone: string }) {
  const fmt = useMemo(() => new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }), [timeZone]);
  const read = useCallback(() => fmt.format(new Date()), [fmt]);
  const now = useSyncExternalStore(subscribe, read, () => "--:--");
  return <b id="ctclock">{now}</b>;
}
