"use client";

import { motion } from "framer-motion";
import { Star, Users, Briefcase, Award } from "lucide-react";
import { fadeInUpSm, staggerContainerFast } from "@/animations/variants";

type StatItem = {
  icon: React.ReactNode;
  value: string;
  label1: string;
  label2: string;
};

const defaultStats: StatItem[] = [
  {
    icon: <Users className="h-6 w-6 text-sage-600" />,
    value: "20,000+",
    label1: "Clients Served",
    label2: "Trivandrum",
  },
  {
    icon: <Award className="h-6 w-6 text-sage-600" />,
    value: "20+",
    label1: "Licensed Therapists",
    label2: "on our team",
  },
  {
    icon: <Briefcase className="h-6 w-6 text-sage-600" />,
    value: "10+",
    label1: "Years Experience",
    label2: "in mental health",
  },
  {
    icon: <Star className="h-6 w-6 fill-amber-500 text-amber-500" />,
    value: "4.9★",
    label1: "Google Rating",
    label2: "Verified reviews",
  },
];

export function StatsBar({ stats = defaultStats }: { stats?: StatItem[] }) {
  return (
    <div className="relative -mt-24 px-6 lg:-mt-32 lg:px-12 z-20">
      <div className="mx-auto max-w-[1280px] rounded-[32px] bg-white border border-ink-50 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-11 shadow-[var(--shadow-card-hover)]">
        <motion.ul
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4 sm:gap-x-6"
        >
          {stats.map((stat, i) => (
            <motion.li
              key={i}
              variants={fadeInUpSm}
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-50 mb-3">
                {stat.icon}
              </div>
              <div className="font-display text-3xl font-semibold text-ink-900 leading-none mb-2">
                {stat.value}
              </div>
              <div className="text-[13px] font-medium text-ink-600 leading-tight">
                {stat.label1}
              </div>
              <div className="text-[12px] text-ink-400 leading-tight">
                {stat.label2}
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
