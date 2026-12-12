import type { Budget } from "@/data/contact";
import type { DetailErrors, Details } from "./types";

type DetailsStepProps = {
  hidden: boolean;
  values: Details;
  projects: string[];
  errors: DetailErrors;
  onChange: (field: keyof Details, value: string) => void;
  onToggleProject: (value: string, checked: boolean) => void;
  projectTypes: string[];
  budgets: Budget[];
};

const fld = (bad: string, full = false) => "fld" + (full ? " full" : "") + (bad ? " bad" : "");

/** Step 3: contact details and a short brief. */
export default function DetailsStep({ hidden, values, projects, errors, onChange, onToggleProject, projectTypes, budgets }: DetailsStepProps) {
  return (
    <div className="bkp" data-step="3" hidden={hidden}>
      <div className="fg">
        <div className={fld(errors.name)}>
          <label htmlFor="bk-name">Your name *</label>
          <input
            id="bk-name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
          />
          <span className="err" aria-live="polite">
            {errors.name}
          </span>
        </div>
        <div className={fld(errors.email)}>
          <label htmlFor="bk-email">Email *</label>
          <input
            id="bk-email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
          />
          <span className="err" aria-live="polite">
            {errors.email}
          </span>
        </div>
        <div className="fld">
          <label htmlFor="bk-company">Company</label>
          <input
            id="bk-company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => onChange("company", e.target.value)}
          />
          <span className="err"></span>
        </div>
        <div className="fld">
          <label htmlFor="bk-site">Current website</label>
          <input
            id="bk-site"
            type="url"
            placeholder="https://"
            autoComplete="url"
            value={values.site}
            onChange={(e) => onChange("site", e.target.value)}
          />
          <span className="err"></span>
        </div>
        <div className="fld full">
          <label>What is it about?</label>
          <div className="opts">
            {projectTypes.map((t) => (
              <label className="chip" key={t}>
                <input
                  type="checkbox"
                  name="ptype"
                  value={t}
                  checked={projects.includes(t)}
                  onChange={(e) => onToggleProject(t, e.target.checked)}
                />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="fld full">
          <label htmlFor="bk-budget">Budget (optional)</label>
          <select id="bk-budget" value={values.budget} onChange={(e) => onChange("budget", e.target.value)}>
            {budgets.map((b) => (
              <option key={b.label} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
          <span className="err"></span>
        </div>
        <div className={fld(errors.msg, true)}>
          <label htmlFor="bk-msg">Tell me a little about the project *</label>
          <textarea
            id="bk-msg"
            required
            placeholder="What do you need, and is there a deadline?"
            value={values.msg}
            onChange={(e) => onChange("msg", e.target.value)}
          ></textarea>
          <span className="err" aria-live="polite">
            {errors.msg}
          </span>
        </div>
      </div>
    </div>
  );
}
