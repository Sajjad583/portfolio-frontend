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
import { getContent, getSetting } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Sajjad Ahmad",
  description: "Sajjad Ahmad is a WordPress and Laravel developer in Islamabad building plugins, stores, migrations and APIs since 2022.",
};

export default async function AboutPage() {
  const [stats, principles, skills, experience, awards, certifications, companies, heroes, certSettings] =
    await Promise.all([
      getContent("aboutStats"),
      getContent("principles"),
      getContent("skills"),
      getContent("experience"),
      getContent("awards"),
      getContent("certifications"),
      getContent("companies"),
      getSetting("heroes"),
      getSetting("certifications"),
    ]);
  const companySites = Object.fromEntries(companies.filter((c) => c.site).map((c) => [c.name, c.site]));
  const companyLogos = Object.fromEntries(companies.filter((c) => c.logo).map((c) => [c.name, c.logo]));
  return (
    <>
      <PageHero {...heroes.about} />
      <AboutIntro stats={stats} principles={principles} />

      <section className="pgs drk" id="skills" aria-labelledby="skh">
        <SectionHead
          eyebrow="Skills"
          id="skh"
          title={<>The tool<br /><em>kit.</em></>}
          text="The stack I use every week, grouped the way projects usually need it."
          textColor="rgba(242,242,238,.7)"
        />
        <SkillsGrid items={skills} />
      </section>

      <section className="pgs" id="experience" aria-labelledby="exh">
        <SectionHead
          eyebrow="Experience"
          id="exh"
          title={<>Where I&apos;ve<br /><em>worked.</em></>}
          text="Roles since 2022, newest first. Client projects live on the work page."
        />
        <Timeline items={experience} sites={companySites} logos={companyLogos} />
      </section>

      <section className="pgs" id="awards" aria-labelledby="awh">
        <SectionHead
          eyebrow="Recognition"
          id="awh"
          title={<>Awards &amp;<br /><em>honours.</em></>}
          text="Recognition for academic merit and technical work, before and during my degree."
        />
        <AwardsGrid items={awards} />
      </section>

      <section className="pgs" id="certifications" aria-labelledby="crh">
        <SectionHead
          eyebrow="Training"
          id="crh"
          titleClassName="crh"
          title="Certifications."
          text="Programs and courses from Amal Academy, the University of Leeds and the DigiSkills Training Program, plus an Oxford ELLT English result. Open any certificate, or check a DigiSkills ID at digiskills.pk/verify."
        />
        <CertificationGrid items={certifications.slice(0, 3)} verifyUrl={certSettings.verifyUrl} />
        <div className="wkmore crm" data-rv="">
          <p>{`${certifications.length} certificates in all, from DigiSkills, Amal Academy, the University of Leeds and Oxford ELLT.`}</p>
          <Link className="btn p" href="/certifications">
            See all certifications <Icon name="ur" />
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
