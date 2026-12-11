import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import type { Step } from "./types";

type BookingFooterProps = {
  step: Step;
  summary: ReactNode;
  continueDisabled: boolean;
  onBack: () => void;
  onNext: () => void;
};

/** Running summary and the Back / Continue (Send request) buttons. */
export default function BookingFooter({ step, summary, continueDisabled, onBack, onNext }: BookingFooterProps) {
  return (
    <div className="bkf" hidden={step === "ok"}>
      <p className="sum" id="bks" aria-live="polite">
        {summary}
      </p>
      <div className="acts">
        <button className="btn gh" type="button" id="bkb" hidden={step === 1 || step === "ok"} onClick={onBack}>
          <Icon name="l" /> Back
        </button>
        <button className="btn p" type="button" id="bkn" hidden={step === "ok"} disabled={continueDisabled} onClick={onNext}>
          {step === 4 ? "Send request " : "Continue "}
          <Icon name="r" />
        </button>
      </div>
    </div>
  );
}
