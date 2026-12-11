import type { Metadata } from "next";
import Link from "next/link";
import AboutIntro from "@/components/about/AboutIntro";
import AwardsGrid from "@/components/about/AwardsGrid";
import SectionHead from "@/components/about/SectionHead";
import SkillsGrid from "@/components/about/SkillsGrid";
import Timeline from "@/components/about/Timeline";
import CertificationGrid from "@/components/certifications/CertificationGrid";
import ContactCta from "@/components/layout/ContactCta";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { ABOUT_STATS, AWARDS, PRINCIPLES, SKILLS } from "@/data/about";
import { CERTIFICATIONS } from "@/data/certifications";
import { EXPERIENCE } from "@/data/experience";

export const metadata: Metadata = {
  title: "About — Sajjad Ahmad",
  description: "Sajjad Ahmad is a WordPress and Laravel developer in Islamabad building plugins, stores, migrations and APIs since 2022.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="Index"
        label="Developer, Islamabad"
        title="About"
        chips={["Building since 2022", "WordPress · WooCommerce · Laravel"]}
        lead="I build WordPress and Laravel systems that stay up and stay secure, for teams around the world."
        band={["WordPress · WooCommerce", "Laravel & APIs", "Clients worldwide", "Islamabad · GMT+5"]}
      />
      <AboutIntro stats={ABOUT_STATS} principles={PRINCIPLES} />

      <section className="pgs drk" id="skills" aria-labelledby="skh">
        <SectionHead
          eyebrow="Skills"
          id="skh"
          title={<>The tool<br /><em>kit.</em></>}
          text="The stack I use every week, grouped the way projects usually need it."
          textColor="rgba(242,242,238,.7)"
        />
        <SkillsGrid items={SKILLS} />
      </section>

      <section className="pgs" id="experience" aria-labelledby="exh">
        <SectionHead
          eyebrow="Experience"
          id="exh"
          title={<>Where I&apos;ve<br /><em>worked.</em></>}
          text="Roles since 2022, newest first. Client projects live on the work page."
        />
        <Timeline items={EXPERIENCE} />
      </section>

      <section className="pgs" id="awards" aria-labelledby="awh">
        <SectionHead
          eyebrow="Recognition"
          id="awh"
          title={<>Awards &amp;<br /><em>honours.</em></>}
          text="Recognition for academic merit and technical work, before and during my degree."
        />
        <AwardsGrid items={AWARDS} />
      </section>

      <section className="pgs" id="certifications" aria-labelledby="crh">
        <SectionHead
          eyebrow="Training"
          id="crh"
          titleClassName="crh"
          title="Certifications."
          text="Programs and courses from Amal Academy, the University of Leeds and the DigiSkills Training Program, plus an Oxford ELLT English result. Open any certificate, or check a DigiSkills ID at digiskills.pk/verify."
        />
        <CertificationGrid items={CERTIFICATIONS.slice(0, 3)} />
        <div className="wkmore crm" data-rv="">
          <p>{`${CERTIFICATIONS.length} certificates in all, from DigiSkills, Amal Academy, the University of Leeds and Oxford ELLT.`}</p>
          <Link className="btn p" href="/certifications">
            See all certifications <Icon name="ur" />
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
