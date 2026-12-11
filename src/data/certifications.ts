/** A certificate shown in the certification grid (About + Certifications pages). Newest first. */
export type Certification = {
  title: string;
  /** "Issued ..." month, e.g. "Nov 2026" */
  issued: string;
  /** Detail lines, joined with <br>. For DigiSkills certificates the first line is prefixed with "DigiSkills · ". */
  run: string[];
  /** Certificate ID, if any */
  id?: string;
  /** DigiSkills PDF in public/certificates/ (also adds the digiskills.pk/verify link) */
  pdf?: string;
  /** External links (issuer record or post); without pdf or links the card says "Certificate on request" */
  links?: { label: string; href: string }[];
};

export const CERTIFICATIONS: Certification[] = [
  { title: "Artificial Intelligence using Python", issued: "Nov 2026", run: ["Aug – Oct 2026"], id: "PMSFQKHMK", pdf: "digiskills-ai-python-2026.pdf" },
  { title: "Shopify Development & Dropshipping", issued: "Nov 2026", run: ["Aug – Oct 2026"], id: "REMTGPMK5", pdf: "digiskills-shopify-2026.pdf" },
  { title: "Oxford ELLT · English Level 7", issued: "Aug 2026", run: ["Oxford ELLT Digital · CEFR B2", "Listening 8 · Reading 8"], id: "896409" },
  {
    title: "Amal Career-Prep Fellowship",
    issued: "Mar 2021",
    run: ["Amal Academy · Dec 2020 – Mar 2021", "Graduated with Honours, batch 170 · Best Mega Project Award"],
    links: [{ label: "View post", href: "https://lnkd.in/p/dNMdfYfU" }],
  },
  { title: "SEO (Search Engine Optimization)", issued: "Jun 2020", run: ["Feb – May 2020"], id: "6CMQR44PQ", pdf: "digiskills-seo-2020.pdf" },
  { title: "E-commerce Management", issued: "Jun 2020", run: ["Feb – May 2020"], id: "TEJKZD5PQ", pdf: "digiskills-ecommerce-2020.pdf" },
  { title: "Digital Marketing", issued: "Feb 2020", run: ["Nov 2019 – Feb 2020"], id: "8FG2BY7PQ", pdf: "digiskills-digital-marketing-2020.pdf" },
  {
    title: "Critical Thinking at University",
    issued: "Dec 2019",
    run: ["University of Leeds · via FutureLearn"],
    links: [{ label: "View certificate", href: "https://www.futurelearn.com/certificates/0g88779" }],
  },
  { title: "WordPress", issued: "Nov 2019", run: ["Aug – Oct 2019"], id: "YZ2PGQMPQ", pdf: "digiskills-wordpress-2019.pdf" },
];

export const DIGISKILLS_VERIFY_URL = "https://digiskills.pk/verify";
