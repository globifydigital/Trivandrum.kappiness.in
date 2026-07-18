import type { Metadata } from "next";
import Script from "next/script";
import { Loader2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";

const BOOKING_WIDGET_ID = "T11k3gVXEMzyR3yK9aW3";
const BOOKING_WIDGET_URL = `https://api.leadconnectorhq.com/widget/booking/${BOOKING_WIDGET_ID}`;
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
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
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
            <div className="relative rounded-[32px] border border-cream-sunken bg-white p-4 shadow-[var(--shadow-card-rest)] sm:p-6 lg:p-8">
              <div
                id="booking-calendar-slot"
                role="region"
                aria-label="Booking calendar"
                className="relative w-full overflow-hidden rounded-[20px] bg-white"
              >
                {/* Inline client-side script for pre-load setup and capture-phase listener */}
                <script
                  dangerouslySetInnerHTML={{
                    __html: `
                      (function() {
                        var iframeId = "${BOOKING_WIDGET_ID}_booking";
                        window.__bookingIframeLoaded = false;
                        
                        window.__handleBookingLoad = function() {
                          if (window.__bookingIframeLoaded) return;
                          window.__bookingIframeLoaded = true;
                          var loader = document.getElementById('booking-loader');
                          var iframe = document.getElementById(iframeId);
                          if (loader) {
                            loader.style.opacity = '0';
                            setTimeout(function() {
                              loader.style.display = 'none';
                            }, 300);
                          }
                          if (iframe) {
                            iframe.style.opacity = '1';
                          }
                        };

                        // 1. Capture-phase listener registered before iframe parser
                        document.addEventListener('load', function(event) {
                          if (event.target && event.target.id === iframeId) {
                            window.__handleBookingLoad();
                          }
                        }, true);

                        // 2. Safety timeout: fade out loader after 4 seconds anyway
                        setTimeout(function() {
                          window.__handleBookingLoad();
                        }, 4000);
                      })();
                    `,
                  }}
                />

                {/* Loading state — overlay that transitions its opacity */}
                <div
                  id="booking-loader"
                  aria-hidden="true"
                  suppressHydrationWarning={true}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-cream-base/80 z-[2] transition-opacity duration-300 ease-in-out opacity-100"
                  style={{ minHeight: "720px" }}
                >
                  <div className="flex flex-col items-center gap-3">
                    <Loader2
                      className="h-8 w-8 animate-spin text-sage-600"
                      strokeWidth={1.75}
                    />
                    <span className="font-sans text-sm text-ink-500">
                      Loading calendar…
                    </span>
                  </div>
                </div>

                <iframe
                  src={BOOKING_WIDGET_URL}
                  id={`${BOOKING_WIDGET_ID}_booking`}
                  title="Book a consultation with a licensed Kappiness psychologist"
                  scrolling="no"
                  loading="eager"
                  referrerPolicy="strict-origin-when-cross-origin"
                  data-initial-iframe-hidden="true"
                  suppressHydrationWarning={true}
                  style={{
                    width: "100%",
                    minHeight: "720px",
                    border: 0,
                    display: "block",
                    position: "relative",
                    zIndex: 1,
                    opacity: 0,
                    transition: "opacity 0.5s ease-in-out",
                  }}
                />

                {/* Inline client-side script for fallback onload assignment */}
                <script
                  dangerouslySetInnerHTML={{
                    __html: `
                      (function() {
                        var iframeId = "${BOOKING_WIDGET_ID}_booking";
                        var iframe = document.getElementById(iframeId);
                        
                        // Fallback check if iframe already loaded by the time we parse this script
                        if (iframe && !window.__bookingIframeLoaded) {
                          iframe.onload = function() {
                            if (window.__handleBookingLoad) window.__handleBookingLoad();
                          };
                        }
                      })();
                    `,
                  }}
                />
              </div>
            </div>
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
