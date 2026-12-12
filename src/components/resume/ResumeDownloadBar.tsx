import Icon from "@/components/ui/Icon";
import { getSetting } from "@/lib/content";
import BrandMark from "./BrandMark";

/** Dark bar above the résumé sheet: file name, size note and the Download PDF button. */
export default async function ResumeDownloadBar() {
  const [{ file: RESUME_FILE }, { resumePdf }] = await Promise.all([getSetting("resume"), getSetting("site")]);
  return (
    <div className="rsdk">
      <div className="rsdkl">
        <span className="rsdkm">
          <BrandMark />
        </span>
        <span className="rsdkf">
          <b>{RESUME_FILE.name}</b>
          <small>{RESUME_FILE.meta}</small>
        </span>
      </div>
      <p className="rsdkc" aria-hidden="true">
        <span>{RESUME_FILE.cue}</span>
        <i></i>
      </p>
      <a className="btn p" href={resumePdf} download>
        Download PDF <Icon name="dl" size={18} />
      </a>
    </div>
  );
}
