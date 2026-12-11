import type { Metadata } from "next";
import SectionHead from "@/components/about/SectionHead";
import CertificationGrid from "@/components/certifications/CertificationGrid";
import ContactCta from "@/components/layout/ContactCta";
import PageHero from "@/components/ui/PageHero";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Certifications — Sajjad Ahmad",
  description:
    "Certificates earned by Sajjad Ahmad: DigiSkills courses, Amal Academy, University of Leeds and Oxford ELLT, with links to view or verify each one.",
};

/** Full certificate list. Linked from the About page only; intentionally not in the navigation. */
export default async function CertificationsPage() {
  const certifications = await getContent("certifications");
  return (
    <>
      <PageHero
        kicker="Index"
        label="Training"
        title="Certifications"
        sup={String(certifications.length).padStart(2, "0")}
        chips={["Open any certificate", "DigiSkills · Amal · Leeds"]}
        lead="Programs and courses completed alongside client work, from WordPress and SEO to AI with Python. Open each certificate, or check a DigiSkills ID at digiskills.pk/verify."
        band={["WordPress & Shopify", "SEO & e-commerce", "AI using Python", "English · CEFR B2"]}
      />
      <section className="pgs" id="certifications" aria-labelledby="crh">
        <SectionHead
          eyebrow="Training"
          id="crh"
          title={<>Courses &amp;<br /><em>programs.</em></>}
          text="Newest first. DigiSkills certificates open as PDFs; the others link to the issuer’s record or post. The Oxford ELLT certificate is available on request."
        />
        <CertificationGrid items={certifications} />
      </section>
      <ContactCta />
    </>
  );
}
