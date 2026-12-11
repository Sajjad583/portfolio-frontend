import type { Metadata } from "next";
import "@/styles/resume.css";
import ContactCta from "@/components/layout/ContactCta";
import ResumeDocument from "@/components/resume/ResumeDocument";
import ResumeDownloadBar from "@/components/resume/ResumeDownloadBar";
import PageHero from "@/components/ui/PageHero";
import { RESUME_HERO } from "@/data/resume";

export const metadata: Metadata = {
  title: "Résumé — Sajjad Ahmad",
  description: "The résumé of Sajjad Ahmad, WordPress and Laravel developer in Islamabad. Read it online or download the PDF.",
};

export default function ResumePage() {
  return (
    <>
      <PageHero {...RESUME_HERO} />
      <section className="pgs drk rsx" aria-label="Résumé">
        <div className="rsdoc">
          <ResumeDownloadBar />
          <ResumeDocument />
        </div>
      </section>
      <ContactCta showResume={false} />
    </>
  );
}
