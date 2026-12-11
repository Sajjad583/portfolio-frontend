import Icon from "@/components/ui/Icon";
import type { BookingResult } from "./types";

type BookingDoneProps = {
  hidden: boolean;
  result: BookingResult | null;
  onAgain: () => void;
};

/** Final panel: what happens next, plus email / calendar / WhatsApp links. */
export default function BookingDone({ hidden, result, onAgain }: BookingDoneProps) {
  return (
    <div className="bkp okp" data-step="ok" hidden={hidden} aria-live="polite">
      <span className="okm">
        <Icon name="ok" size={28} />
      </span>
      <h3>{result ? result.title : "Almost done"}</h3>
      <p className="okt">{result?.text}</p>
      <div className="acts">
        <a className="btn p okmail" href={result?.mail ?? "#"} hidden={result?.sent}>
          Open email <Icon name="mail" />
        </a>
        <a className="btn okics" download="meeting-sajjad-ahmad.ics" href={result?.icsUrl ?? "#"}>
          Add to calendar <Icon name="cal" />
        </a>
        <a className="btn okwa" target="_blank" rel="noopener" href={result?.wa ?? "#"}>
          WhatsApp <Icon name="chat" />
        </a>
        <button className="btn gh okagain" type="button" onClick={onAgain}>
          Book another
        </button>
      </div>
    </div>
  );
}
