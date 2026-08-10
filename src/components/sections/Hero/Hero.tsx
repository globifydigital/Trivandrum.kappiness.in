"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ArrowRight, ShieldCheck, Phone } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import {
  fadeInUp,
  fadeInUpSm,
  fadeInScale,
  staggerContainerHero,
  EASE_OUT_SOFT,
} from "@/animations/variants";
import { HeroVisual } from "./HeroVisual";
import { HeroStats } from "./HeroStats";
import { track } from "@/lib/analytics";

export interface HeroProps {
  title?: React.ReactNode;
  subtitle?: string;
  trustText?: string;
  imageSrc?: string;
  altText?: string;
  showFloatingCards?: boolean;
}

export function Hero({
  title,
  subtitle,
  trustText = "Trusted by Families Across Kerala",
  imageSrc,
  altText,
  showFloatingCards = true,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      {/* Ambient background orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-24 h-[520px] w-[520px] rounded-full bg-[#5D3A29]/40 blur-[120px]" />
        <div className="absolute -right-24 top-1/3 h-[480px] w-[480px] rounded-full bg-[#3B1D0E]/50 blur-[110px]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-6 pb-40 lg:px-12 lg:pt-10 lg:pb-56">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:items-center">
          {/* Left column */}
          <motion.div
            variants={staggerContainerHero}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <motion.div variants={fadeInUpSm} className="inline-flex">
              <div className="inline-flex items-center gap-2 rounded-full bg-transparent border border-cream-base/20 px-3.5 py-2">
                <ShieldCheck
                  className="h-4 w-4 fill-white text-white"
                  strokeWidth={1.5}
                />
                <span className="text-[13px] font-medium text-cream-50">
                  {trustText}
                </span>
              </div>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={fadeInUp}
              className="mt-6 font-display font-medium text-cream-base text-[44px] leading-[1.05] tracking-[-0.025em] sm:text-[56px] lg:text-[72px] lg:leading-[1.02]"
            >
              {title || (
                <>
                  Talk to a Licensed <br className="hidden sm:block" />
                  Online Psychologist <br className="hidden sm:block" />
                  in <span className="text-clay-200">Kerala</span> Today
                </>
              )}
            </motion.h1>

            <motion.p
              variants={fadeInUpSm}
              className="mt-6 max-w-[540px] text-[17px] leading-[1.55] text-cream-base/90 lg:text-[18px]"
            >
              {subtitle || "Confidential online counselling in Malayalam, English, and Tamil for anxiety, depression, stress, relationships and emotional wellbeing."}
            </motion.p>

            <motion.div
              variants={fadeInScale}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <CTAButton
                href={`tel:${contact.phone}`}
                size="lg"
                variant="primary"
                leadingIcon={<Phone strokeWidth={1.75} className="text-clay-700" />}
                trailingIcon={<ArrowRight strokeWidth={1.75} className="text-clay-700" />}
                className="sm:min-w-[280px] !bg-clay-100 !text-clay-700 hover:!bg-clay-200 !shadow-none"
                onClick={() => {
                  track("phone_click", {
                    location: "hero",
                    cta_label: "Call Now",
                    cta_type: "phone",
                    destination: `tel:${contact.phone}`,
                  });
                }}
              >
                Call Now
              </CTAButton>

              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                onClick={() => {
                  track("hero_cta_click", {
                    location: "hero",
                    cta_label: "Chat on WhatsApp",
                    cta_type: "whatsapp",
                    destination: contact.whatsappHref,
                  });
                  track("whatsapp_click", {
                    location: "hero",
                    cta_label: "Chat on WhatsApp",
                    destination: contact.whatsappHref,
                  });
                }}
                className="group inline-flex items-center justify-center gap-2.5 h-14 px-10 rounded-full bg-transparent border border-cream-base/30 text-[17px] font-medium text-cream-50 transition-[background-color,border-color,transform] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-cream-base hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-base sm:min-w-[240px]"
              >
                <WhatsAppMark className="h-5 w-5 text-cream-50" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>

            <motion.div
              variants={fadeInUpSm}
              transition={{ delay: 0.44, duration: 0.32, ease: EASE_OUT_SOFT }}
              className="mt-10"
            >
              <HeroStats />
            </motion.div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial="hidden"
            animate="visible"
            className="relative lg:pl-4"
          >
            <HeroVisual imageSrc={imageSrc} altText={altText} showFloatingCards={showFloatingCards} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
