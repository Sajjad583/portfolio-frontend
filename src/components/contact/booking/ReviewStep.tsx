import type { Step } from "./types";

export type ReviewRow = { label: string; value: string; step: Exclude<Step, 4 | "ok"> };

type ReviewStepProps = {
  hidden: boolean;
  rows: ReviewRow[];
  onEdit: (step: ReviewRow["step"]) => void;
};

/** Step 4: summary of everything entered, each row with an Edit link back to its step. */
export default function ReviewStep({ hidden, rows, onEdit }: ReviewStepProps) {
  return (
    <div className="bkp" data-step="4" hidden={hidden}>
      <p className="bkq">Check the details before sending</p>
      <ul className="rv" id="rv">
        {rows.map((r) => (
          <li key={r.label}>
            <small>{r.label}</small>
            <span>{r.value}</span>
            <button type="button" data-go={r.step} onClick={() => onEdit(r.step)}>
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
