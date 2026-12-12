import type { ResumeHeaderInfo } from "@/data/resume";
import BrandMark from "./BrandMark";
import ResumeStamp from "./ResumeStamp";
import { CvLinkedInIcon, CvMailIcon, CvPhoneIcon } from "./CvIcons";

/** Letterhead of the résumé: brand, document label, name, stamp, role and contact line. */
export default function ResumeHeader({ header: H }: { header: ResumeHeaderInfo }) {
  return (
    <header className="cvhd">
      <div className="cvtop">
        <span className="cvlogo">
          <BrandMark className="cvmk" />
          <span>
            {H.brand[0]}
            <br />
            {H.brand[1]}
          </span>
        </span>
        <span className="cvdoc">{H.docLabel}</span>
      </div>
      <div className="cvname">
        <h1>
          {H.firstName}
          <br />
          {H.lastName}
        </h1>
        <ResumeStamp text={H.stampText} />
      </div>
      <p className="cvrole">
        {H.role} <span>/</span> {H.roleFocus}
      </p>
      <ul className="cvct">
        <li>{H.location}</li>
        <li>
          <a href={`mailto:${H.email}`}>
            <CvMailIcon />
            {H.email}
          </a>
        </li>
        <li>
          <a href={H.phoneHref}>
            <CvPhoneIcon />
            {H.phone}
          </a>
        </li>
        <li>
          <a href={H.linkedinHref}>
            <CvLinkedInIcon />
            {H.linkedinLabel}
          </a>
        </li>
        <li>{H.availability}</li>
      </ul>
    </header>
  );
}
