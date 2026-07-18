"use client";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUpSm } from "@/animations/variants";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
  iconWrapperClass?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  className,
  iconWrapperClass = "bg-clay-50 text-clay-600",
}: FeatureCardProps) {
  return (
    <motion.div
      variants={fadeInUpSm}
      className={cn(
        "flex flex-col p-6 rounded-[24px] bg-white shadow-[var(--shadow-xs)] border border-transparent",
        "transition-all duration-300 hover:shadow-[var(--shadow-sm)] hover:border-cream-sunken",
        className
      )}
    >
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-[12px] mb-5 [&_svg]:w-6 [&_svg]:h-6 [&_svg]:stroke-[1.75]",
          iconWrapperClass
        )}
      >
        {icon}
      </div>
      <h3 className="font-display font-medium text-ink-900 text-[20px] leading-tight mb-3">
        {title}
      </h3>
      <p className="font-sans text-[15px] text-ink-700 leading-[1.6]">
        {description}
      </p>
    </motion.div>
  );
}
