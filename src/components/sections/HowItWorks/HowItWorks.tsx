"use client";
import { motion } from "framer-motion";
import { Leaf, CalendarCheck, Users, Star, ShieldCheck, Phone } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { StepCard } from "@/components/shared/Cards/StepCard";
import { CTAButton } from "@/components/shared/CTAButton/CTAButton";
import { howItWorksData } from "@/data/how-it-works";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";
import { staggerContainerFast, fadeInUpSm } from "@/animations/variants";
import Image from "next/image";

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden" id="how-it-works">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Simple. Private. Effective."
          labelVariant="chip"
          labelIcon={<Leaf />}
          headline="How Online Counselling Works"
          subheading="Getting support is easier than you think. Follow these simple steps and start your journey towards a happier, healthier you."
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 mt-16"
        >
          {howItWorksData.map((step, index) => (
            <StepCard
              key={step.stepNumber}
              stepNumber={step.stepNumber}
              illustration={step.illustration}
              title={step.title}
              description={step.description}
              features={step.features}
              isLast={index === howItWorksData.length - 1}
            />
          ))}
        </motion.div>

        {/* Bottom CTA Block */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpSm}
          className="mt-16 bg-cream-raised rounded-[24px] p-6 lg:p-10 flex flex-col xl:flex-row items-center gap-8 lg:gap-12"
        >
          {/* Left: Image & Text */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 flex-grow w-full xl:w-auto text-center md:text-left">
            <div className="relative w-[180px] h-[160px] shrink-0 rounded-2xl overflow-hidden">
              <Image
                src="/images/backgrounds/armchair-cta.png"
                alt="Serene green therapy armchair"
                fill
                className="object-cover"
                sizes="180px"
              />
            </div>
            <div>
              <h3 className="font-display font-medium text-ink-900 text-[24px] md:text-[28px] leading-[1.2] mb-3">
                You don't have to go through<br className="hidden md:block" /> it alone. We're here for you.
              </h3>
              <p className="font-sans text-[16px] text-ink-700 max-w-[360px] mx-auto md:mx-0">
                Take the first step towards a better tomorrow. We'll walk with you.
              </p>
            </div>
          </div>

          {/* Middle: Buttons */}
          <div className="flex flex-col gap-3 w-full sm:w-auto shrink-0">
            <CTAButton
              href={`tel:${contact.phone}`}
              variant="primary"
              leadingIcon={<Phone className="h-5 w-5" strokeWidth={1.75} />}
              onClick={() =>
                track("phone_click", {
                  cta_id: "how_it_works_call_now",
                  location: "how_it_works",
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
                  cta_id: "how_it_works_whatsapp",
                  location: "how_it_works",
                  cta_label: "Chat on WhatsApp",
                  cta_type: "whatsapp",
                  destination: contact.whatsappHref,
                })
              }
            >
              Chat on WhatsApp
            </CTAButton>
          </div>

          {/* Right: Stats Strip */}
          <div className="flex items-center gap-6 md:gap-8 w-full xl:w-auto justify-center xl:justify-end xl:border-l xl:border-ink-200 xl:pl-10">
            <div className="flex flex-col items-center text-center gap-1.5">
              <div className="h-10 w-10 rounded-full bg-clay-100 flex items-center justify-center text-clay-600">
                <Users className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="font-display font-medium text-ink-900 text-[18px]">100,000+</div>
              <div className="font-sans text-[12px] text-ink-600 leading-tight">Sessions<br/>Completed</div>
            </div>
            
            <div className="w-px h-16 bg-ink-200 hidden md:block"></div>
            
            <div className="flex flex-col items-center text-center gap-1.5">
              <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500">
                <Star className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="font-display font-medium text-ink-900 text-[18px]">4.9</div>
              <div className="font-sans text-[12px] text-ink-600 leading-tight">Google<br/>Rating</div>
            </div>

            <div className="w-px h-16 bg-ink-200 hidden md:block"></div>

            <div className="flex flex-col items-center text-center gap-1.5">
              <div className="h-10 w-10 rounded-full bg-sage-100 flex items-center justify-center text-sage-600">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="font-display font-medium text-ink-900 text-[18px]">100%</div>
              <div className="font-sans text-[12px] text-ink-600 leading-tight">Confidential<br/>& Secure</div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
