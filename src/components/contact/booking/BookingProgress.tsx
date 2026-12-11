import { BOOKING_STEPS } from "@/data/contact";
import type { Step } from "./types";

/** "01 Meeting · 02 Date & time · …" progress list. */
export default function BookingProgress({ step }: { step: Step }) {
  return (
    <ol className="bks" aria-label="Booking steps">
      {BOOKING_STEPS.map((label, i) => {
        const cls = [i + 1 === step ? "on" : "", typeof step === "number" && i + 1 < step ? "done" : ""]
          .filter(Boolean)
          .join(" ");
        return (
          <li key={label} className={cls || undefined}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
