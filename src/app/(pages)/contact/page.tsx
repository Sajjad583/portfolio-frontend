import type { Metadata } from "next";
import ContactChannels from "@/components/contact/ContactChannels";
import BookingScheduler from "@/components/contact/booking/BookingScheduler";
import PageHero from "@/components/ui/PageHero";
import { CONTACT_HERO } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact — Sajjad Ahmad",
  description: "Book a call or send a brief to Sajjad Ahmad, WordPress and Laravel developer in Islamabad.",
};

/* The static contact page was built with cta:false, so it has no closing ContactCta section. */
export default function ContactPage() {
  return (
    <>
      <PageHero {...CONTACT_HERO} />
      <section className="pgs" aria-label="Book a meeting">
        <div className="ctg">
          <ContactChannels />
          <BookingScheduler />
        </div>
      </section>
    </>
  );
}
