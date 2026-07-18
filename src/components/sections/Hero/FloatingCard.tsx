"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUpSm, EASE_IN_OUT_QUIET } from "@/animations/variants";

type FloatingCardProps = {
  className?: string;
  children: React.ReactNode;
  drift?: boolean;
};

export function FloatingCard({
  className,
  children,
  drift = true,
}: FloatingCardProps) {
  const reduce = useReducedMotion();
  const shouldDrift = drift && !reduce;

  return (
    <motion.div
      variants={fadeInUpSm}
      className={cn(
        "absolute rounded-2xl bg-cream-base/95 backdrop-blur-md",
        "border border-cream-sunken",
        "shadow-[var(--shadow-float)]",
        "px-5 py-4",
        className,
      )}
      animate={
        shouldDrift
          ? { y: [0, -4, 0], x: [0, 2, 0] }
          : undefined
      }
      transition={
        shouldDrift
          ? {
              duration: 6,
              ease: EASE_IN_OUT_QUIET,
              repeat: Infinity,
              repeatType: "mirror",
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
