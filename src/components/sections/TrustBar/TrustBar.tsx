"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Lock,
  MessageSquare,
  Video,
  Zap,
  Star,
} from "lucide-react";
import {
  fadeInUpSm,
  staggerContainerFast,
} from "@/animations/variants";

type TrustItem = {
  icon: React.ReactNode;
  circleClass: string;
  primary: string;
  secondary: string;
};

const items: TrustItem[] = [
  {
    icon: <Stethoscope className="h-6 w-6 text-clay-200" strokeWidth={1.5} />,
    circleClass: "border border-white/20",
    primary: "Licensed",
    secondary: "Psychologists",
  },
  {
    icon: <Lock className="h-6 w-6 text-clay-200" strokeWidth={1.5} />,
    circleClass: "border border-white/20",
    primary: "100%",
    secondary: "Confidential",
  },
  {
    icon: <MessageSquare className="h-6 w-6 text-clay-200" strokeWidth={1.5} />,
    circleClass: "border border-white/20",
    primary: "Malayalam",
    secondary: "& English",
  },
  {
    icon: <Video className="h-6 w-6 text-clay-200" strokeWidth={1.5} />,
    circleClass: "border border-white/20",
    primary: "Secure Online",
    secondary: "Sessions",
  },
  {
    icon: <Zap className="h-6 w-6 text-clay-200" strokeWidth={1.5} />,
    circleClass: "border border-white/20",
    primary: "Same-Day",
    secondary: "Appointments",
  },
  {
    icon: <Star className="h-6 w-6 text-clay-200" strokeWidth={1.5} />,
    circleClass: "border border-white/20",
    primary: "Highly Rated",
    secondary: "by Patients",
  },
];

export function TrustBar() {
  return (
    <div className="relative -mt-24 px-6 lg:-mt-32 lg:px-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainerFast}
        className="mx-auto max-w-[1360px] rounded-[32px] bg-white/10 border border-white/10 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-11 backdrop-blur-sm"
        role="list"
        aria-label="Why choose Kappiness"
      >
        <ul className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-3 sm:gap-y-10 lg:grid-cols-6 lg:gap-x-6">
          {items.map((item, i) => (
            <motion.li
              key={i}
              variants={fadeInUpSm}
              className="flex flex-col items-center text-center"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full ${item.circleClass}`}
                aria-hidden="true"
              >
                {item.icon}
              </div>
              <div className="mt-4 text-[15px] font-semibold leading-tight text-cream-50">
                {item.primary}
              </div>
              <div className="text-[15px] font-semibold leading-tight text-cream-50">
                {item.secondary}
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
