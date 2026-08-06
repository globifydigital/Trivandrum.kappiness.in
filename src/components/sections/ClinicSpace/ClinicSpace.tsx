"use client";

import { motion } from "framer-motion";
import { Coffee, Trees, Home, Shield } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { fadeInUpSm, staggerContainerFast } from "@/animations/variants";

const spaces = [
  {
    icon: <Home className="h-6 w-6 text-sage-600" />,
    name: "The Mud House Room",
    description: "Designed with sustainable, traditional materials for a grounding, natural, and safe environment.",
  },
  {
    icon: <Trees className="h-6 w-6 text-sage-600" />,
    name: "The Garden Retreat",
    description: "An open-air private retreat surrounded by calming greenery for peaceful therapy and reflection.",
  },
  {
    icon: <Coffee className="h-6 w-6 text-sage-600" />,
    name: "Mental Health Café",
    description: "A warm, welcoming café-style reception area designed to feel comfortable, cozy, and pressure-free.",
  },
  {
    icon: <Shield className="h-6 w-6 text-sage-600" />,
    name: "Private Therapy Rooms",
    description: "Completely soundproofed, cozy spaces featuring soft lighting and relaxed seating for total comfort.",
  },
];

export function ClinicSpace() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-white" id="clinic-space">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Our Trivandrum Centre"
          labelVariant="chip"
          headline={<>A Different Kind of <span className="relative inline-block">Therapy Space<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
          subheading="We designed Kappiness to feel like somewhere you'd want to be - not somewhere you feel you have to go."
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {spaces.map((space, index) => (
            <motion.div
              key={index}
              variants={fadeInUpSm}
              className="group relative flex flex-col p-6 rounded-[24px] bg-cream-base/30 border border-cream-sunken hover:border-sage-200 hover:bg-sage-50/20 transition-all duration-300 shadow-[var(--shadow-card-rest)] hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sage-600 mb-5 border border-cream-sunken transition-all group-hover:bg-sage-50">
                {space.icon}
              </div>
              <h3 className="font-display font-medium text-ink-900 text-[20px] mb-2 leading-tight">
                {space.name}
              </h3>
              <p className="font-sans text-[14px] text-ink-700 leading-relaxed">
                {space.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
