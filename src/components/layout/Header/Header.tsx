"use client";

import { motion } from "framer-motion";
import Link from "next/link";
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
          aria-label="Kappiness — Home"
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
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            onClick={() =>
              track("whatsapp_click", {
                location: "header",
                cta_label: "WhatsApp",
                destination: `https://wa.me/${contact.whatsapp}`,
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
            className="!px-4 sm:!px-7 !bg-[#EEDBC5] !text-[#42210B] hover:!bg-[#E5CDAF] !shadow-none whitespace-nowrap text-sm sm:text-base"
            onClick={() =>
              track("book_consultation_click", {
                location: "header",
                cta_label: nav.ctaLabel,
                cta_type: "book",
                destination: nav.ctaHref,
              })
            }
          >
            <span className="hidden sm:inline">{nav.ctaLabel}</span>
            <span className="inline sm:hidden">Call Now</span>
          </CTAButton>
        </div>
      </div>
    </motion.header>
  );
}
