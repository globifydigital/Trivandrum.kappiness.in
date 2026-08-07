"use client";

import { motion } from "framer-motion";
import { Star, Users, BadgeCheck, Lock } from "lucide-react";
import {
  fadeInUpSm,
  staggerContainerFast,
} from "@/animations/variants";

type Stat = {
  icon: React.ReactNode;
  value: React.ReactNode;
  primary: string;
  secondary?: string;
};

const stats: Stat[] = [
  {
    icon: <Star className="h-5 w-5 text-clay-200" strokeWidth={1.5} />,
    value: "4.9",
    primary: "Google Rating",
  },
  {
    icon: <Users className="h-5 w-5 text-clay-200" strokeWidth={1.75} />,
    value: "100,000+",
    primary: "Sessions",
    secondary: "Completed",
  },
  {
    icon: <BadgeCheck className="h-5 w-5 text-clay-200" strokeWidth={1.75} />,
    value: "Licensed",
    primary: "Psychologists",
  },
  {
    icon: <Lock className="h-5 w-5 text-clay-200" strokeWidth={1.75} />,
    value: "100%",
    primary: "Private &",
    secondary: "Confidential",
  },
];

export function HeroStats() {
  return (
    <motion.ul
      variants={staggerContainerFast}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
      aria-label="Trust indicators"
    >
      {stats.map((stat, i) => (
        <motion.li
          key={i}
          variants={fadeInUpSm}
          className="rounded-2xl bg-white/5 border border-cream-base/10 px-4 py-4 sm:px-5 sm:py-5"
        >
          <div className="flex items-center gap-2">
            {stat.icon}
            <span className="font-display text-2xl font-medium leading-none text-cream-base tabular-nums">
              {stat.value}
            </span>
          </div>
          {i === 0 ? (
            <div className="mt-2 flex items-center gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star
                  key={s}
                  className="h-[11px] w-[11px] fill-gold-500 text-gold-500"
                  strokeWidth={0}
                />
              ))}
            </div>
          ) : null}
          <div className="mt-2 text-[13px] leading-tight text-cream-base/80">
            <div>{stat.primary}</div>
            {stat.secondary ? <div>{stat.secondary}</div> : null}
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
