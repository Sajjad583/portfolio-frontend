import { Fragment } from "react";
import type { ResumeLanguage } from "@/data/resume";

/** Languages paragraph: "English <span>Professional</span><small>…</small>Urdu <span>Native</span>". */
export default function LanguageList({ languages }: { languages: ResumeLanguage[] }) {
  return (
    <p className="cvlang">
      {languages.map((l) => (
        <Fragment key={l.name}>
          {l.name} <span className="cvd">{l.level}</span>
          {l.note ? <small className="cvlgx">{l.note}</small> : null}
        </Fragment>
      ))}
    </p>
  );
}
