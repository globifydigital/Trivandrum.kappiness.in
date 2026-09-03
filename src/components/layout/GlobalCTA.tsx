"use client";

import { motion } from "framer-motion";
import { Heart, CalendarCheck, ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { fadeInUpSm, staggerContainerFast } from "@/animations/variants";
import { CTAButton } from "@/components/shared/CTAButton/CTAButton";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";

export function GlobalCTA() {
  return (
    <section className="px-6 lg:px-12 pb-12 pt-4 bg-[#fdfaf5]">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainerFast}
          className="relative flex flex-col xl:flex-row overflow-hidden rounded-[32px] bg-white border border-ink-100 shadow-[var(--shadow-card-rest)]"
        >
          {/* Left: Image block */}
          <div className="relative w-full xl:w-[380px] h-[300px] xl:h-auto shrink-0 xl:border-r border-cream-sunken/50">
            <Image
              src="/images/backgrounds/armchair-cta.png"
              alt="Comfortable green armchair in a peaceful room"
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 380px"
              priority
            />
            {/* Fallback styling if image is missing */}
            <div className="absolute inset-0 bg-[#e3d8cd]/20 flex items-center justify-center -z-10">
              <span className="text-clay-800 font-medium">Armchair Image</span>
            </div>
          </div>

          {/* Right: Content Area */}
          <div className="flex-1 p-8 lg:p-12 flex flex-col lg:flex-row gap-10 lg:gap-16 justify-between items-center">
            
            {/* Content Left (Headline, text) */}
            <div className="flex-1">
              <motion.h2 variants={fadeInUpSm} className="font-display text-[32px] md:text-[38px] leading-[1.15] text-ink-900 font-medium tracking-tight">
                Ready to Take the <br className="hidden md:block"/> 
                <span className="text-clay-600">First Step?</span>
              </motion.h2>
              
              <motion.p variants={fadeInUpSm} className="mt-4 text-ink-600 text-[16px] leading-relaxed max-w-sm mb-6">
                You don't have to go through it alone. We're here to listen, support and help you heal.
              </motion.p>

              <motion.div variants={fadeInUpSm}>
                <Heart className="h-6 w-6 text-clay-600" strokeWidth={2} />
              </motion.div>
            </div>

            {/* Content Right (CTA, Buttons, Avatars) */}
            <div className="w-full lg:w-[380px] shrink-0 flex flex-col justify-center xl:pl-12 xl:border-l border-ink-100">
              <motion.div variants={fadeInUpSm}>
                <div className="flex items-start gap-4 mb-6">
                   <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center shrink-0">
                     <Phone className="h-6 w-6 text-clay-500" strokeWidth={1.5} />
                   </div>
                   <div>
                     <h3 className="font-sans text-[18px] text-ink-900 font-medium mb-1">
                       Call Now for Consultation
                     </h3>
                     <p className="text-[13px] text-ink-600 leading-tight">
                       Call our team directly to discuss your needs and set up your session today.
                     </p>
                   </div>
                </div>

                <div className="flex flex-col gap-3 mb-6">
                  <CTAButton
                    href={`tel:${contact.phone}`}
                    variant="primary"
                    leadingIcon={<Phone className="h-5 w-5" strokeWidth={1.75} />}
                    trailingIcon={<ArrowRight strokeWidth={1.75} />}
                    onClick={() =>
                      track("phone_click", {
                        cta_id: "global_cta_call_now",
                        location: "global_cta",
                        cta_label: "Call Now",
                        cta_type: "phone",
                        destination: `tel:${contact.phone}`,
                        phone_number: contact.phone,
                      })
                    }
                  >
                    Call Now
                  </CTAButton>
                  <CTAButton
                    href={contact.whatsappHref}
                    variant="secondary"
                    leadingIcon={<WhatsAppMark className="h-5 w-5" />}
                    onClick={() =>
                      track("whatsapp_click", {
                        cta_id: "global_cta_whatsapp",
                        location: "global_cta",
                        cta_label: "Chat on WhatsApp",
                        cta_type: "whatsapp",
                        destination: contact.whatsappHref,
                      })
                    }
                  >
                    Chat on WhatsApp
                  </CTAButton>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-cream-sunken overflow-hidden">
                        {/* Placeholder for avatars */}
                      </div>
                    ))}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#556c5e] text-[10px] font-bold text-white">
                      20k+
                    </div>
                  </div>
                  <p className="text-[11px] text-ink-500 leading-tight max-w-[140px]">
                    Trusted by 20,000+ individuals and families across Kerala.
                  </p>
                </div>
              </motion.div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
