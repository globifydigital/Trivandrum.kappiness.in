"use client";

import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";

export function WhatsAppButton() {
  return (
    <>
      <style>{`
        @keyframes whatsappPopIn {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .whatsapp-float-btn {
          animation: whatsappPopIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) 1s forwards;
        }
      `}</style>
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={() =>
          track("whatsapp_click", {
            cta_id: "floating_whatsapp",
            location: "floating",
            cta_label: "Floating WhatsApp",
            cta_type: "whatsapp",
            destination: contact.whatsappHref,
          })
        }
        className="whatsapp-float-btn opacity-0 fixed right-6 bottom-24 md:bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/15 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-[#20ba5a] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppMark className="h-7 w-7 text-white fill-white" />
      </a>
    </>
  );
}
