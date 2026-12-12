/** A certificate shown in the certification grid (About + Certifications pages). Newest first. */
export type Certification = {
  title: string;
  /** "Issued ..." month, e.g. "Nov 2026" */
  issued: string;
  /** Detail lines, joined with <br>. For DigiSkills certificates the first line is prefixed with "DigiSkills · ". */
  run: string[];
  /** Certificate ID, if any */
  id?: string;
  /** DigiSkills PDF in public/certificates/ (also adds the DigiSkills verify link) */
  pdf?: string;
  /** External links (issuer record or post); without pdf or links the card says "Certificate on request" */
  links?: { label: string; href: string }[];
};
