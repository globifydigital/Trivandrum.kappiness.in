"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { fadeInUpSm, staggerContainerFast } from "@/animations/variants";

interface ServiceDetailsProps {
  coversTitle?: string;
  coversBullets: string[];
  approachTitle?: string;
  approachParagraphs: string[];
}

export function ServiceDetails({
  coversTitle = "What This Service Covers",
  coversBullets,
  approachTitle = "How Our Approach Works",
  approachParagraphs,
}: ServiceDetailsProps) {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-white" id="service-details">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column — Covers */}
          <motion.div
            variants={staggerContainerFast}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col"
          >
            <h2 className="font-display font-medium text-ink-900 text-3xl mb-6">
              {coversTitle}
            </h2>
            <ul className="space-y-4">
              {coversBullets.map((bullet, index) => (
                <motion.li
                  key={index}
                  variants={fadeInUpSm}
                  className="flex items-start gap-3.5 text-[16px] text-ink-700 leading-normal"
                >
                  <CheckCircle2 className="h-5 w-5 text-sage-600 mt-0.5 shrink-0" strokeWidth={2} />
                  <span>{bullet}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column — Approach */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInUpSm}
            className="flex flex-col bg-cream-base/30 rounded-[28px] border border-cream-sunken p-8 sm:p-10"
          >
            <h2 className="font-display font-medium text-ink-900 text-2xl mb-5">
              {approachTitle}
            </h2>
            <div className="space-y-4 text-[15px] sm:text-[16px] text-ink-700 leading-relaxed font-sans">
              {approachParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
