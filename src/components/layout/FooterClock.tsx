"use client";

import { useFooterClock } from "@/components/runtime/clock-store";

/** Footer Islamabad time (#ftclock), updated every second. */
export default function FooterClock() {
  const time = useFooterClock();
  return (
    <p className="ftc" id="ftclock">
      {time}
    </p>
  );
}
