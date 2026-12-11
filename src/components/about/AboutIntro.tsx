import Principles from "@/components/about/Principles";
import type { Principle, Stat } from "@/data/about";

type AboutIntroProps = {
  stats: Stat[];
  principles: Principle[];
};

/** "Hello" introduction, the stats band and the "How I work" panels. */
export default function AboutIntro({ stats, principles }: AboutIntroProps) {
  return (
    <section className="pgs abi" aria-label="Introduction">
      <div className="abg">
        <div>
          <p className="eyb2" data-rv="">
            Hello
          </p>
          <p className="abs" data-rv="">
            I&apos;m Sajjad, a developer who likes the <em>unglamorous parts</em> of the web: the plugin that has to survive
            updates, the migration that can&apos;t lose a record, the site a team edits every day.
          </p>
        </div>
        <div className="abp" data-rv="">
          <p>
            Since 2022, I&apos;ve built WordPress, WooCommerce and Laravel work for teams around the world. I&apos;ve worked on
            commercial plugins sold on the WooCommerce Marketplace, built payment gateways and a scheduling plugin, and moved an
            established magazine onto WordPress without losing a single subscriber.
          </p>
          <p>
            I work from Islamabad with clients across time zones, so wherever you are, you can wake up to progress. I keep
            everything written down, reply within 24 hours, and hand over every project so your team can run it without me. When
            something breaks, I tell you what happened instead of hiding it.
          </p>
        </div>
      </div>
      <div className="sband abst">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd className={s.small ? "sm" : undefined}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Principles items={principles} />
    </section>
  );
}
