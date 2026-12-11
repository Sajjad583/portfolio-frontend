import type { ResumeCert } from "@/data/resume";

/** One certificate in section 07. */
export default function CertItem({ year, title, issuer }: ResumeCert) {
  return (
    <li>
      <span className="cvd">{year}</span>
      <span>
        {title}
        <small>{issuer}</small>
      </span>
    </li>
  );
}
