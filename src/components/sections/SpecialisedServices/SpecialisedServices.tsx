"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { staggerContainerFast, fadeInUpSm } from "@/animations/variants";
import Image from "next/image";

// Placeholder data for the new services
const specialisedServices = [
  {
    title: "Anxiety & Stress",
    description: "Manage overthinking, worry, panic attacks and stress.",
    iconId: "anxiety",
  },
  {
    title: "Depression",
    description: "Find hope and support to feel better and live fully.",
    iconId: "depression",
  },
  {
    title: "Relationship Counselling",
    description: "Build healthier connections and resolve conflicts.",
    iconId: "relationship",
  },
  {
    title: "Child & Adolescent Therapy",
    description: "Nurturing young minds for a brighter, confident future.",
    iconId: "child",
  },
  {
    title: "Women's Mental Health",
    description: "Support for mood, stress, self-esteem and wellbeing.",
    iconId: "womens",
  },
  {
    title: "Workplace Wellbeing",
    description: "Cope with work stress, burnout and career challenges.",
    iconId: "workplace",
  },
  {
    title: "Sleep Issues",
    description: "Improve sleep quality and restore your daily energy.",
    iconId: "sleep",
  },
  {
    title: "Grief & Trauma",
    description: "Heal from past experiences with compassionate support.",
    iconId: "grief",
  },
];

export function SpecialisedServices() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden bg-cream-base" id="specialised-services">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Support for Every Stage of Life"
          labelVariant="chip"
          labelIcon={<Leaf className="text-sage-600" />}
          headline={<>Counselling for Every<br className="hidden md:block"/> Need. Every Stage. Every You.</>}
          subheading="From everyday stress to life's biggest challenges, we're here with the right support for you and your loved ones."
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mt-16"
        >
          {specialisedServices.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUpSm}
              className="bg-white rounded-[24px] p-6 shadow-[var(--shadow-card-rest)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300 border border-transparent hover:border-ink-100 flex flex-col h-full group"
            >
              <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-6">
                {/* Fallback to image or text */}
                <span className="text-[10px] uppercase font-bold tracking-tighter">Icon</span>
              </div>
              <h3 className="font-display font-medium text-ink-900 text-[18px] mb-2">{service.title}</h3>
              <p className="font-sans text-[14px] text-ink-600 mb-6 flex-grow">{service.description}</p>
              
              <a href={`#service-${service.iconId}`} className="inline-flex items-center gap-1.5 font-sans font-medium text-[14px] text-clay-600 group-hover:text-clay-700 transition-colors">
                Learn more <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
