"use client";

import { useFooterClock } from "@/components/runtime/clock-store";

/** Footer local time (#ftclock) in the site's time zone, updated every second. */
export default function FooterClock({ timeZone }: { timeZone: string }) {
  const time = useFooterClock(timeZone);
  return (
    <p className="ftc" id="ftclock">
      {time}
    </p>
  );
}
