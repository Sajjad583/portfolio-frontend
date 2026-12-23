import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import ContactCta from "@/components/layout/ContactCta";
import WorkBrowser from "@/components/work/WorkBrowser";
import { countLabel, getContent, getSetting } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work — Sajjad Ahmad",
  description: "Selected WordPress, WooCommerce and Laravel work by Sajjad Ahmad: plugins, migrations and client websites.",
};

export default async function WorkPage() {
  const [projects, heroes] = await Promise.all([getContent("projects"), getSetting("heroes")]);
  return (
    <>
      <PageHero {...heroes.work} sup={countLabel(projects.length)} />
      <section className="pgs drk" aria-label="Projects">
        <WorkBrowser projects={projects} />
        <div className="wkmore" data-rv>
          <p>
            {`${projects.length} live projects, mostly WordPress and WooCommerce, with Shopify and Laravel along the way. Ask if you want to see something close to your project.`}
          </p>
          <Link className="btn p inv" href="/contact">
            Ask about similar work <Icon name="ur" />
          </Link>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
