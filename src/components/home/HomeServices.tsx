import type { HomeService } from "@/data/home";
import SectionHead from "./SectionHead";
import ServicePanel from "./ServicePanel";
import ServicePanelList from "./ServicePanelList";

/** "What I'm hired for" (section.xsv#services). */
export default function HomeServices({ services }: { services: HomeService[] }) {
  return (
    <section className="xsv" id="services" aria-label="Services">
      <SectionHead
        title={
          <>
            What I&apos;m
            <br />
            hired for
          </>
        }
        caption={
          <>
            Most work lands in
            <br />
            one of four areas.
          </>
        }
        href="/contact"
        linkLabel="Start a project"
      />
      <ServicePanelList>
        {services.map((s, i) => (
          <ServicePanel key={s.href} service={s} index={i} total={services.length} />
        ))}
      </ServicePanelList>
    </section>
  );
}
