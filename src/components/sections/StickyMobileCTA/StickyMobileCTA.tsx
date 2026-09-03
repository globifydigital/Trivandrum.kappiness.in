"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";

export function StickyMobileCTA() {
  const [shouldShow, setShouldShow] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const scrollPercent = (window.scrollY / scrollHeight) * 100;
      if (scrollPercent >= 20) {
        setShouldShow(true);
      } else {
        setShouldShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initially
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // One-time pulse effect 800ms after appearing
  useEffect(() => {
    if (shouldShow) {
      const timer = setTimeout(() => {
        setPulse(true);
        // Turn off pulse state after the animation finishes (1.2s) to prevent any looping
        setTimeout(() => setPulse(false), 1200);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setPulse(false);
    }
  }, [shouldShow]);

  return (
    <>
      <style>{`
        @keyframes stickyPulse {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
          100% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
        }
        .whatsapp-sticky-pulse {
          animation: stickyPulse 1.2s ease-out 1;
        }
      `}</style>
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden px-4 py-4 bg-cream-base/85 backdrop-blur-[12px] backdrop-saturate-[140%] border-t border-white/60 shadow-[0_-4px_24px_rgba(0,0,0,0.04)] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          shouldShow ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center gap-3 max-w-[480px] mx-auto">
          {/* Call Now Button */}
          <a
            href={`tel:${contact.phone}`}
            onClick={() =>
              track("phone_click", {
                cta_id: "sticky_mobile_call_now",
                location: "sticky_mobile",
                cta_label: "Call Now",
                cta_type: "phone",
                destination: `tel:${contact.phone}`,
                phone_number: contact.phone,
              })
            }
            className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full border border-sage-300 bg-white text-ink-900 font-medium text-[15px] shadow-sm hover:bg-sage-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2"
          >
            <Phone className="h-4.5 w-4.5 text-ink-700 stroke-[1.75]" />
            <span>Call Now</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("whatsapp_click", {
                cta_id: "sticky_mobile_whatsapp",
                location: "sticky_mobile",
                cta_label: "WhatsApp",
                cta_type: "whatsapp",
                destination: contact.whatsappHref,
              })
            }
            className={`flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full bg-[#25D366] text-white font-medium text-[15px] shadow-md hover:bg-[#20ba5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 ${
              pulse ? "whatsapp-sticky-pulse" : ""
            }`}
          >
            <WhatsAppMark className="h-5 w-5 text-white fill-white" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
