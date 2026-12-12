/* Résumé types. The content itself comes from the backend (src/lib/content.ts): the collections resumeStats,
   resumeSkills, resumeExperience, resumeAwards, resumeLanguages and resumeCerts, the "resume" setting (file, header,
   profile, education, certVerify, footer) and heroes.resume. */

export type ResumeCompany = { name: string; url?: string };

export type ResumeExperience = {
  dates: string;
  role: string;
  company: ResumeCompany;
  location: string;
  bullets: string[];
};

export type ResumeSkill = { label: string; value: string };
export type ResumeAward = { year: string; title: string };
export type ResumeStat = { value: string; label: string };
export type ResumeLanguage = { name: string; level: string; note?: string };
export type ResumeCert = { year: string; title: string; issuer: string };

/** Download bar above the document. */
export type ResumeFile = { name: string; meta: string; cue: string };

/** Letterhead of the résumé. */
export type ResumeHeaderInfo = {
  brand: [string, string];
  docLabel: string;
  firstName: string;
  lastName: string;
  stampText: string;
  role: string;
  roleFocus: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedinHref: string;
  linkedinLabel: string;
  availability: string;
};

export type ResumeEducation = { degree: string; school: string; grade: string; dates: string };

export type ResumeCertVerify = { href: string; heading: string; label: string; note: string };
