import type { MeetingType } from "@/data/contact";

type MeetingStepProps = {
  hidden: boolean;
  type: string;
  format: string;
  onType: (t: MeetingType) => void;
  onFormat: (f: string) => void;
  meetingTypes: MeetingType[];
  meetingFormats: string[];
};

/** Step 1: meeting type and format. */
export default function MeetingStep({ hidden, type, format, onType, onFormat, meetingTypes, meetingFormats }: MeetingStepProps) {
  return (
    <div className="bkp" data-step="1" hidden={hidden}>
      <p className="bkq">What would you like to talk about?</p>
      <div className="mt" role="radiogroup" aria-label="Meeting type">
        {meetingTypes.map((t) => (
          <label className="opt" key={t.name}>
            <input
              type="radio"
              name="mtype"
              value={t.name}
              data-dur={t.minutes}
              checked={type === t.name}
              onChange={() => onType(t)}
            />
            <span>
              <strong>{t.name}</strong>
              <em>{t.minutes} min</em>
              <small>{t.description}</small>
            </span>
          </label>
        ))}
      </div>
      <div className="bkrow">
        <p className="bkq">Where should we meet?</p>
        <div className="opts" role="radiogroup" aria-label="Meeting format">
          {meetingFormats.map((f) => (
            <label className="chip" key={f}>
              <input type="radio" name="mfmt" value={f} checked={format === f} onChange={() => onFormat(f)} />
              <span>{f}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
