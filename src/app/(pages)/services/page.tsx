import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactCta from "@/components/layout/ContactCta";
import ServiceStack from "@/components/services/ServiceStack";
import ServiceCard from "@/components/services/ServiceCard";
import SectionIntro from "@/components/services/SectionIntro";
import ProcessSteps from "@/components/services/ProcessSteps";
import EngagementCards from "@/components/services/EngagementCards";
import FaqAccordion from "@/components/services/FaqAccordion";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — Sajjad Ahmad",
  description:
    "WordPress builds, custom plugins and WooCommerce, migrations, security, Laravel APIs, debugging and speed optimization.",
};

export default async function ServicesPage() {
  const [services, processSteps, engagements, faqs, projects] = await Promise.all([
    getContent("services"),
    getContent("processSteps"),
    getContent("engagements"),
    getContent("serviceFaqs"),
    getContent("projects"),
  ]);
  return (
    <>
      <PageHero
        kicker="Index"
        label="What I'm hired for"
        title="Services"
        sup="07"
        chips={["Built to be edited", "Plugins · WooCommerce · APIs"]}
        lead="Most work lands in one of seven areas. Each one ends with something your team can run without me."
        band={["WordPress builds", "Plugins & WooCommerce", "Migrations", "Security & Laravel"]}
      />
      <ServiceStack>
        {services.map((s, i) => (
          <ServiceCard key={s.id} service={s} index={i} projects={projects} />
        ))}
      </ServiceStack>
      <section className="pgs drk" aria-labelledby="prh">
        <SectionIntro
          eyebrow="How a project runs"
          id="prh"
          line="Four steps,"
          em="no surprises."
          note="You always know what is happening, what is next and what it costs. Updates come in writing, so nothing depends on a call you missed."
          noteColor="rgba(242,242,238,.7)"
        />
        <ProcessSteps steps={processSteps} />
      </section>
      <section className="pgs" aria-labelledby="enh">
        <SectionIntro
          eyebrow="Ways to work together"
          id="enh"
          line="Pick what"
          em="fits."
          note="Not sure which one? Book a short call and we will figure it out together."
          noteColor="var(--mute)"
        />
        <EngagementCards items={engagements} />
      </section>
      <section className="pgs" aria-labelledby="fqh" style={{ paddingTop: 0 }}>
        <div className="pg2">
          <div data-rv>
            <p className="eyb2">Questions</p>
            <h2 className="h2x" id="fqh">
              Good to
              <br />
              <em>know.</em>
            </h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
