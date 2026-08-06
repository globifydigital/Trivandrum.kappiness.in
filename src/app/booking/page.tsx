import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { BookingCalendar } from "@/components/forms/BookingCalendar";

const LEADCONNECTOR_EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";

export const metadata: Metadata = {
  title: "Book Your Consultation | Kappiness — Online Counselling Kerala",
  description:
    "Choose a convenient date and time to schedule a confidential consultation with one of our experienced psychologists.",
  alternates: { canonical: "/booking" },
  openGraph: {
    title: "Book Your Consultation | Kappiness",
    description:
      "Choose a convenient date and time to schedule a confidential consultation with one of our experienced psychologists.",
    url: "/booking",
    type: "website",
  },
};

export default function BookingPage() {
  return (
    <main id="main-content" className="relative min-h-dvh bg-cream-base text-ink-900">
      {/* Header on the site's dark gradient — matches home page treatment */}
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B]">
        <Header />
      </div>

      <section
        aria-labelledby="booking-heading"
        className="relative px-6 py-16 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading
            variant="centered"
            headline={
              <>
                Book Your{" "}
                <span className="italic text-clay-500">Consultation</span>
              </>
            }
            subheading="Choose a convenient date and time to schedule a confidential consultation with one of our experienced psychologists."
            id="booking-heading"
          />

          {/* Premium booking container — LeadConnector calendar embedded below */}
          <div className="mx-auto mt-4 max-w-[960px]">
            <BookingCalendar />
          </div>
        </div>
      </section>

      <Footer />

      {/* LeadConnector auto-resize bridge — listens for postMessage events
          from the booking iframe and adjusts its height as the user navigates
          steps (date → time → confirmation). afterInteractive keeps it off
          the LCP critical path. */}
      <Script
        src={LEADCONNECTOR_EMBED_SCRIPT}
        strategy="afterInteractive"
      />
    </main>
  );
}
