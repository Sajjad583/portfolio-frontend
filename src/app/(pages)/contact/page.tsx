import type { Metadata } from "next";
import ContactChannels from "@/components/contact/ContactChannels";
import BookingScheduler from "@/components/contact/booking/BookingScheduler";
import { bookingEndpoint } from "@/data/contact";
import PageHero from "@/components/ui/PageHero";
import { getContent, getSetting } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Sajjad Ahmad",
  description: "Book a call or send a brief to Sajjad Ahmad, WordPress and Laravel developer in Islamabad.",
};

/* The static contact page was built with cta:false, so it has no closing ContactCta section. */
export default async function ContactPage() {
  const [heroes, site, contact, channels, meetingTypes, meetingFormats, projectTypes, budgets] = await Promise.all([
    getSetting("heroes"),
    getSetting("site"),
    getSetting("contact"),
    getContent("contactChannels"),
    getContent("meetingTypes"),
    getContent("meetingFormats"),
    getContent("projectTypes"),
    getContent("budgets"),
  ]);
  return (
    <>
      <PageHero {...heroes.contact} />
      <section className="pgs" aria-label="Book a meeting">
        <div className="ctg">
          <ContactChannels channels={channels} timeZone={site.timeZone} />
          <BookingScheduler
            endpoint={bookingEndpoint()}
            booking={contact.booking}
            steps={contact.steps}
            meetingTypes={meetingTypes}
            meetingFormats={meetingFormats.map((f) => f.text)}
            projectTypes={projectTypes.map((t) => t.text)}
            budgets={budgets}
          />
        </div>
      </section>
    </>
  );
}
