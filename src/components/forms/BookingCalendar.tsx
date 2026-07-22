"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { trackConversion } from "@/lib/analytics";

const BOOKING_WIDGET_ID = "T11k3gVXEMzyR3yK9aW3";
const BOOKING_WIDGET_URL = `https://api.leadconnectorhq.com/widget/booking/${BOOKING_WIDGET_ID}`;

export function BookingCalendar() {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    // 1. Safety timeout: fade out loader after 4 seconds anyway
    const timer = setTimeout(() => {
      setIframeLoaded(true);
    }, 4000);

    // 2. Setup GHL postMessage listener to track successful bookings
    const handleMessage = (event: MessageEvent) => {
      const origin = event.origin;
      // Allow messages from leadconnector or msgsndr domains
      if (!origin.includes("leadconnectorhq.com") && !origin.includes("msgsndr.com")) {
        return;
      }

      try {
        const messageData = event.data;
        // GoHighLevel/LeadConnector booking completes broadcast:
        // event.data = ["msgsndr-booking-complete", { ...details }]
        if (Array.isArray(messageData) && messageData[0] === "msgsndr-booking-complete") {
          const details = messageData[1] || {};
          
          trackConversion("booking_success", {
            email: details.email,
            phone: details.phone,
            first_name: details.firstName || details.first_name,
            last_name: details.lastName || details.last_name,
            transaction_id: details.appointmentId || details.id || `ghl_${Date.now()}`,
            value: 0,
            currency: "INR",
          });
        }
      } catch (e) {
        console.error("Error processing LeadConnector message:", e);
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  const handleLoad = () => {
    setIframeLoaded(true);
  };

  return (
    <div className="relative rounded-[32px] border border-cream-sunken bg-white p-4 shadow-[var(--shadow-card-rest)] sm:p-6 lg:p-8">
      <div
        id="booking-calendar-slot"
        role="region"
        aria-label="Booking calendar"
        className="relative w-full overflow-hidden rounded-[20px] bg-white"
      >
        {/* Loading state */}
        {!iframeLoaded && (
          <div
            id="booking-loader"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-cream-base/80 z-[2] transition-opacity duration-300 ease-in-out"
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
        )}

        <iframe
          src={BOOKING_WIDGET_URL}
          id={`${BOOKING_WIDGET_ID}_booking`}
          title="Book a consultation with a licensed Kappiness psychologist"
          scrolling="no"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={handleLoad}
          style={{
            width: "100%",
            minHeight: "720px",
            border: 0,
            display: "block",
            position: "relative",
            zIndex: 1,
            opacity: iframeLoaded ? 1 : 0,
            transition: "opacity 0.5s ease-in-out",
          }}
        />
      </div>
    </div>
  );
}
