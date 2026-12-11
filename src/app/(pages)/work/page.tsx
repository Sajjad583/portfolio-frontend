import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import ContactCta from "@/components/layout/ContactCta";
import WorkBrowser from "@/components/work/WorkBrowser";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work — Sajjad Ahmad",
  description: "Selected WordPress, WooCommerce and Laravel work by Sajjad Ahmad: plugins, migrations and client websites.",
};

export default async function WorkPage() {
  const projects = await getContent("projects");
  return (
    <>
      <PageHero
        kicker="Index"
        label="Selected work"
        title="Work"
        sup="16"
        chips={["Sites that hold up", "Plugins · Migrations · Websites"]}
        lead="Sixteen projects from 2022 to 2026: WooCommerce plugins on the official marketplace, a magazine migration and websites for clients around the world."
        band={["WooCommerce plugins", "Platform migration", "Client websites", "2022 — 2025"]}
      />
      <section className="pgs drk" aria-label="Projects">
        <WorkBrowser projects={projects} />
        <div className="wkmore" data-rv>
          <p>
            Sixteen live projects, mostly WordPress and WooCommerce, with Shopify and Laravel along the way. Ask if you
            want to see something close to your project.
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
