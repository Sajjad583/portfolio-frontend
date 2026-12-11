import type { Metadata } from "next";
import Loader from "@/components/layout/Loader";
import ContactCta from "@/components/layout/ContactCta";
import HomeHero from "@/components/home/HomeHero";
import SkillsMarquee from "@/components/home/SkillsMarquee";
import StatsBand from "@/components/home/StatsBand";
import ProjectsGallery from "@/components/home/ProjectsGallery";
import HomeServices from "@/components/home/HomeServices";
import HomeMotion from "@/components/home/HomeMotion";
import { HOME_SERVICES, HOME_STATS } from "@/data/home";
import { HOME_PROJECTS, HOME_PROJECTS_END } from "@/data/home-projects";
import { HOME_SKILLS } from "@/data/home-skills";

export const metadata: Metadata = {
  title: "Sajjad Ahmad — WordPress & Laravel",
  description:
    "Portfolio of Sajjad Ahmad, WordPress and Laravel developer in Islamabad: case studies, services, experience and résumé.",
};

export default function HomePage() {
  return (
    <>
      <Loader />
      <HomeHero />
      <SkillsMarquee skills={HOME_SKILLS} />
      <StatsBand stats={HOME_STATS} />
      <ProjectsGallery projects={HOME_PROJECTS} end={HOME_PROJECTS_END} />
      <HomeServices services={HOME_SERVICES} />
      <ContactCta />
      <HomeMotion />
    </>
  );
}
