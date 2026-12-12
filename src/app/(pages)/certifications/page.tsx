import type { Metadata } from "next";
import SectionHead from "@/components/about/SectionHead";
import CertificationGrid from "@/components/certifications/CertificationGrid";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/ui/PageHero";
import { countLabel, getContent, getSetting } from "@/lib/content";

export const metadata: Metadata = {
  title: "Certifications — Sajjad Ahmad",
  description:
    "Certificates earned by Sajjad Ahmad: DigiSkills courses, Amal Academy, University of Leeds and Oxford ELLT, with links to view or verify each one.",
};

/** Full certificate list. Linked from the About page only; intentionally not in the navigation. */
export default async function CertificationsPage() {
  const [certifications, heroes, certSettings] = await Promise.all([
    getContent("certifications"),
    getSetting("heroes"),
    getSetting("certifications"),
  ]);
  return (
    <>
      <PageHero {...heroes.certifications} sup={countLabel(certifications.length)} />
      <section className="pgs" id="certifications" aria-labelledby="crh">
        <SectionHead
          eyebrow="Training"
          id="crh"
          title={<>Courses &amp;<br /><em>programs.</em></>}
          text="Newest first. DigiSkills certificates open as PDFs; the others link to the issuer’s record or post. The Oxford ELLT certificate is available on request."
        />
        <CertificationGrid items={certifications} verifyUrl={certSettings.verifyUrl} />
      </section>
      <ContactCta />
    </>
  );
}
