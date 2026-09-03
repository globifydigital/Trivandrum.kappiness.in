"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import KappinessLogo from "@/components/icons/custom/KappinessLogo";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { nav, contact } from "@/config/site";
import { fadeInUpSm } from "@/animations/variants";
import { track } from "@/lib/analytics";

export function Header() {
  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={fadeInUpSm}
      className="relative z-40 w-full"
      role="banner"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-6 py-6 lg:px-12 lg:py-7">
        <Link
          href="/"
          aria-label="Kappiness - Home"
          className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-base rounded-md"
        >
          <KappinessLogo className="h-20 sm:h-28 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-10">
          {nav.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-[15px] font-medium text-cream-50 transition-colors duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-clay-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-4 focus-visible:ring-offset-cream-base rounded-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            onClick={() =>
              track("whatsapp_click", {
                cta_id: "header_whatsapp",
                location: "header",
                cta_label: "WhatsApp",
                cta_type: "whatsapp",
                destination: contact.whatsappHref,
              })
            }
            className="hidden md:inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-transparent border border-cream-base/30 text-[15px] font-medium text-cream-50 transition-[background-color,border-color,transform] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-cream-base hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-base"
          >
            <WhatsAppMark className="h-5 w-5 text-cream-50" />
            <span>WhatsApp</span>
          </a>

          <CTAButton
            href={nav.ctaHref}
            size="md"
            variant="primary"
            leadingIcon={<Phone className="h-4 w-4 text-clay-700" strokeWidth={2} />}
            className="!px-4 sm:!px-7 !bg-clay-100 !text-clay-700 hover:!bg-clay-200 !shadow-none whitespace-nowrap text-sm sm:text-base"
            onClick={() =>
              track("phone_click", {
                cta_id: "header_call_now",
                location: "header",
                cta_label: nav.ctaLabel,
                cta_type: "phone",
                destination: nav.ctaHref,
                phone_number: contact.phone,
              })
            }
          >
            <span>{nav.ctaLabel}</span>
          </CTAButton>
        </div>
      </div>
    </motion.header>
  );
}
