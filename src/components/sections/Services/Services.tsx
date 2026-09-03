"use client";
import { motion } from "framer-motion";
import { Leaf, CalendarCheck, Phone } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { ServiceCard } from "@/components/shared/Cards/ServiceCard";
import { CTAButton } from "@/components/shared/CTAButton/CTAButton";
import { servicesData } from "@/data/services";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";
import { staggerContainerFast, fadeInUpSm } from "@/animations/variants";

import { TRIVANDRUM_SERVICES } from "@/data/trivandrum-campaign";

export interface ServiceItem {
  id: string;
  icon: any;
  title: string;
  description: string;
  link?: string;
}

export interface ServicesProps {
  campaign?: "trivandrum";
  headline?: React.ReactNode;
  subheading?: string;
}

export function Services({ campaign, headline, subheading }: ServicesProps) {
  const activeServices = (campaign === "trivandrum" ? TRIVANDRUM_SERVICES : servicesData) as ServiceItem[];

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden" id="services">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="What Brings You Here Today?"
          labelVariant="chip"
          labelIcon={<Leaf />}
          headline={headline || <>Find Support for What<br className="hidden md:block"/> You're Going Through</>}
          subheading={subheading || "Life can be challenging. You don't have to face it alone. Choose what you're struggling with and take the first step towards feeling better."}
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6"
        >
          {activeServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={<Icon />}
                href={service.link || `tel:${contact.phone}`}
              />
            );
          })}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpSm}
          className="mt-12 lg:mt-16 flex flex-col md:flex-row items-center justify-between bg-sage-50 rounded-[24px] p-8 lg:p-10 relative overflow-hidden"
        >
          {/* Decorative leaf element could go here, for now using CSS radial/gradients to match the vibe or an absolute SVG */}
          <div className="relative z-10 text-center md:text-left mb-8 md:mb-0">
            <h3 className="font-display font-medium text-ink-900 text-[24px] mb-2">
              Not sure where to start?
            </h3>
            <p className="font-sans text-[16px] text-ink-700">
              Our team is here to help you find the right support.
            </p>
          </div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <CTAButton
              href={`tel:${contact.phone}`}
              variant="primary"
              leadingIcon={<Phone className="h-[18px] w-[18px]" strokeWidth={1.75} />}
              onClick={() =>
                track("phone_click", {
                  cta_id: "services_call_now",
                  location: "services",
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
                  cta_id: "services_whatsapp",
                  location: "services",
                  cta_label: "Chat on WhatsApp",
                  cta_type: "whatsapp",
                  destination: contact.whatsappHref,
                })
              }
            >
              Chat on WhatsApp
            </CTAButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
