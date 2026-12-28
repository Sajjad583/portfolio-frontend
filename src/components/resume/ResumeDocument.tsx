import { getResumeData } from "@/lib/resume-data";
import ResumeSheet from "./ResumeSheet";

/** The résumé sheet with the site's (cached) content. */
export default async function ResumeDocument() {
  return <ResumeSheet data={await getResumeData()} />;
}
