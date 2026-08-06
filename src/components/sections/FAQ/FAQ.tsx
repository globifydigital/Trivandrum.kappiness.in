"use client";

import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { FAQAccordion, type CampaignType } from "./FAQAccordion";
import { fadeInUpSm } from "@/animations/variants";

export interface FAQProps {
  campaign?: CampaignType;
  headline?: React.ReactNode;
  subheading?: string;
}

export function FAQ({ campaign, headline, subheading }: FAQProps) {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden bg-[#fdfaf5]" id="faq">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Got Questions? We've Got Answers."
          labelVariant="chip"
          labelIcon={<HelpCircle className="text-sage-600" />}
          headline={headline || <>Frequently <span className="relative inline-block">Asked<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span> Questions</>}
          subheading={subheading || "Everything you need to know about online counselling with Kappiness."}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInUpSm}
        >
          <FAQAccordion campaign={campaign} />
        </motion.div>
      </div>
    </section>
  );
}
