"use client";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUpSm } from "@/animations/variants";

import { contact } from "@/config/site";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
  className?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  href = `tel:${contact.phone}`,
  className,
}: ServiceCardProps) {
  return (
    <motion.div
      variants={fadeInUpSm}
      className={cn(
        "group relative flex flex-col p-6 rounded-[24px] bg-white text-left",
        "border border-transparent shadow-[var(--shadow-card-rest)]",
        "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] hover:border-sage-200",
        className
      )}
    >
      <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-cream-base border border-cream-raised text-clay-500 mb-5 transition-all group-hover:bg-sage-50 group-hover:border-sage-200 group-hover:text-sage-600 [&_svg]:w-6 [&_svg]:h-6 md:[&_svg]:w-7 md:[&_svg]:h-7 [&_svg]:stroke-[1.75]">
        {icon}
      </div>

      <h3 className="font-display font-medium text-ink-900 text-[20px] leading-tight mb-2">
        {title}
      </h3>

      <p className="font-sans text-[15px] text-ink-700 leading-[1.5] flex-grow">
        {description}
      </p>
    </motion.div>
  );
}
