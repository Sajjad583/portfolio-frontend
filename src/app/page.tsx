import type { Metadata } from "next";
import ContactCta from "@/components/layout/ContactCta";
import HomeHero from "@/components/home/HomeHero";
import SkillsMarquee from "@/components/home/SkillsMarquee";
import StatsBand from "@/components/home/StatsBand";
import ProjectsGallery from "@/components/home/ProjectsGallery";
import HomeServices from "@/components/home/HomeServices";
import HomeMotion from "@/components/home/HomeMotion";
import { getContent, getSetting } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sajjad Ahmad — WordPress & Laravel",
  description:
    "Portfolio of Sajjad Ahmad, WordPress and Laravel developer in Islamabad: case studies, services, experience and résumé.",
};

export default async function HomePage() {
  const [skills, stats, projects, services, home] = await Promise.all([
    getContent("homeSkills"),
    getContent("homeStats"),
    getContent("homeProjects"),
    getContent("homeServices"),
    getSetting("home"),
  ]);

  return (
    <>
      <HomeHero />
      <SkillsMarquee skills={skills} />
      <StatsBand stats={stats} />
      <ProjectsGallery projects={projects} end={home.projectsEnd} />
      <HomeServices services={services} />
      <ContactCta />
      <HomeMotion />
    </>
  );
}
