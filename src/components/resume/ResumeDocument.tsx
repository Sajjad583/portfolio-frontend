import { getContent, getSetting } from "@/lib/content";
import AwardItem from "./AwardItem";
import BrandMark from "./BrandMark";
import CertItem from "./CertItem";
import { CvMailIcon, CvPhoneIcon } from "./CvIcons";
import ExperienceItem from "./ExperienceItem";
import LanguageList from "./LanguageList";
import ResumeHeader from "./ResumeHeader";
import ResumeSection from "./ResumeSection";
import SectionHeading from "./SectionHeading";
import SkillRow from "./SkillRow";

/** The résumé sheet (article.rcv), styled by src/styles/resume.css. */
export default async function ResumeDocument() {
  const [resume, RESUME_STATS, RESUME_SKILLS, RESUME_EXPERIENCE, RESUME_AWARDS, RESUME_LANGUAGES, RESUME_CERTS] = await Promise.all([
    getSetting("resume"),
    getContent("resumeStats"),
    getContent("resumeSkills"),
    getContent("resumeExperience"),
    getContent("resumeAwards"),
    getContent("resumeLanguages"),
    getContent("resumeCerts"),
  ]);
  const {
    header: RESUME_HEADER,
    profile: RESUME_PROFILE,
    education: RESUME_EDUCATION,
    certVerify: RESUME_CERT_VERIFY,
    footer: RESUME_FOOTER,
  } = resume;
  return (
    <article className="rcv" aria-label="Résumé of Sajjad Ahmad">
      <i className="cvcm tl"></i>
      <i className="cvcm tr"></i>
      <i className="cvcm bl"></i>
      <i className="cvcm br"></i>
      <ResumeHeader header={RESUME_HEADER} />
      <div className="cvbody">
        <div className="cvrw cvpro">
          <div>
            <SectionHeading num="01" title="Profile" />
            <p className="cvlead">{RESUME_PROFILE}</p>
          </div>
          <dl className="cvnum">
            {RESUME_STATS.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <ResumeSection num="02" title="Core skills">
          <dl className="cvsk">
            {RESUME_SKILLS.map((s) => (
              <SkillRow key={s.label} {...s} />
            ))}
          </dl>
        </ResumeSection>
        <ResumeSection num="03" title="Experience">
          <ol className="cvxp">
            {RESUME_EXPERIENCE.map((x) => (
              <ExperienceItem key={x.dates} {...x} />
            ))}
          </ol>
        </ResumeSection>
        <div className="cvrw cv3">
          <ResumeSection num="04" title="Education">
            <div className="cvedu">
              <h3>{RESUME_EDUCATION.degree}</h3>
              <p>{RESUME_EDUCATION.school}</p>
              <p className="cvedx">{RESUME_EDUCATION.grade}</p>
              <span className="cvd">{RESUME_EDUCATION.dates}</span>
            </div>
          </ResumeSection>
          <ResumeSection num="05" title="Recognition">
            <ul className="cvaw">
              {RESUME_AWARDS.map((a) => (
                <AwardItem key={a.year} {...a} />
              ))}
            </ul>
          </ResumeSection>
          <ResumeSection num="06" title="Languages">
            <LanguageList languages={RESUME_LANGUAGES} />
          </ResumeSection>
        </div>
        <ResumeSection
          num="07"
          title="Certifications"
          headingExtra={
            <a className="cvhv" href={RESUME_CERT_VERIFY.href}>
              {RESUME_CERT_VERIFY.heading}
            </a>
          }
        >
          <ul className="cvaw cvcrt">
            {RESUME_CERTS.map((c) => (
              <CertItem key={c.issuer} {...c} />
            ))}
          </ul>
          <p className="cvcrn">
            {RESUME_CERT_VERIFY.note}
            <a href={RESUME_CERT_VERIFY.href}>{RESUME_CERT_VERIFY.label}</a>.
          </p>
        </ResumeSection>
      </div>
      <footer className="cvft">
        <span>
          <BrandMark className="cvfm" width={20} height={16} /> {RESUME_FOOTER}
        </span>
        <span>
          <a href={`mailto:${RESUME_HEADER.email}`}>
            <CvMailIcon />
            {RESUME_HEADER.email}
          </a>{" "}
          ·{" "}
          <a href={RESUME_HEADER.phoneHref}>
            <CvPhoneIcon />
            {RESUME_HEADER.phone}
          </a>
        </span>
      </footer>
    </article>
  );
}
