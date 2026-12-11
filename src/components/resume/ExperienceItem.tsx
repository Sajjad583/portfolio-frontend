import type { ResumeExperience } from "@/data/resume";
import { CvExternalIcon } from "./CvIcons";

/** One role in the Experience timeline. */
export default function ExperienceItem({ dates, role, company, location, bullets }: ResumeExperience) {
  return (
    <li>
      <div className="cvxm">
        <span className="cvd">{dates}</span>
        <p>
          {company.url ? (
            <a className="cvco" href={company.url} target="_blank" rel="noopener">
              {company.name}
              <CvExternalIcon />
            </a>
          ) : (
            company.name
          )}
        </p>
        <small>{location}</small>
      </div>
      <div className="cvxb">
        <h3>{role}</h3>
        <ul>
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
