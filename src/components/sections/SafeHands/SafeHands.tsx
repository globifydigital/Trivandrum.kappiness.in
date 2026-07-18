"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FileText, Lock, Heart } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { staggerContainerFast, fadeInUpSm } from "@/animations/variants";

const safeHandsData = [
  {
    icon: ShieldCheck,
    title: "Ethical & Professional Care",
    description: "All our professionals follow a strict code of ethics and best practices to ensure the highest quality care.",
  },
  {
    icon: FileText,
    title: "Licensed & Verified Professionals",
    description: "Our counsellors are qualified, licensed and experienced in their respective fields.",
  },
  {
    icon: Lock,
    title: "Secure & Compliant Platform",
    description: "We use industry-standard security measures to keep your information safe and private.",
  },
  {
    icon: Heart,
    title: "Compassionate Support",
    description: "We truly care about your journey and are here to support you with kindness and empathy.",
  },
];

export function SafeHands() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden bg-[#fdfaf5]" id="safe-hands">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Our Promise to You"
          labelVariant="chip"
          labelIcon={<ShieldCheck className="text-sage-600" />}
          headline={<>You're in Safe Hands.<br className="hidden md:block"/> <span className="text-clay-600 relative inline-block">Always.<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
          subheading="Your trust is our responsibility. We follow the highest standards of care, ethics and professionalism."
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16"
        >
          {safeHandsData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={fadeInUpSm}
                className="bg-white rounded-[24px] p-8 lg:p-10 flex flex-col items-center text-center shadow-[var(--shadow-card-rest)]"
              >
                <div className="h-16 w-16 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-6">
                  <Icon className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <h3 className="font-display font-medium text-ink-900 text-[20px] leading-tight mb-4">
                  {item.title}
                </h3>
                <div className="w-8 h-[2px] bg-sage-200 mb-4 rounded-full"></div>
                <p className="font-sans text-[14px] text-ink-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
