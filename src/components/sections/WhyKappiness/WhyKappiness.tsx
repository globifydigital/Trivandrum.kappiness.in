"use client";
import { motion } from "framer-motion";
import { HeartHandshake, CalendarCheck, ShieldCheck, Lock, Heart, User } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { FeatureCard } from "@/components/shared/Cards/FeatureCard";
import { CTAButton } from "@/components/shared/CTAButton/CTAButton";
import { whyKappinessData } from "@/data/why-kappiness";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { staggerContainerFast, fadeInUpSm } from "@/animations/variants";
import Image from "next/image";

export function WhyKappiness() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden" id="why-kappiness">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Why Choose Kappiness?"
          labelVariant="chip"
          labelIcon={<HeartHandshake />}
          headline={<>Why Thousands Choose <br className="hidden md:block"/> <span className="text-clay-600">Kappiness</span></>}
          subheading="We combine clinical expertise with genuine care and cutting-edge technology to deliver the best online counselling experience."
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16"
        >
          {whyKappinessData.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={index}
                icon={<Icon />}
                title={feature.title}
                description={feature.description}
              />
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
