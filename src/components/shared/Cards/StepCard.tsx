"use client";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUpSm } from "@/animations/variants";

export interface StepFeature {
  icon: ReactNode;
  text: string;
}

interface StepCardProps {
  stepNumber: string;
  illustration: ReactNode;
  title: string;
  description: string;
  features: StepFeature[];
  className?: string;
  isLast?: boolean;
}

export function StepCard({
  stepNumber,
  illustration,
  title,
  description,
  features,
  className,
  isLast = false,
}: StepCardProps) {
  return (
    <motion.div
      variants={fadeInUpSm}
      className={cn(
        "relative flex flex-col pt-8 px-6 pb-6 rounded-[32px] bg-white text-center shadow-[var(--shadow-card-rest)] h-full",
        className
      )}
    >
      {/* Floating step number */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-clay-700 text-cream-base font-sans text-[15px] font-semibold tabular-nums shadow-sm">
        {stepNumber}
      </div>

      {/* Decorative dashed connector for desktop (only if not last) */}
      {!isLast && (
        <div className="hidden lg:block absolute top-12 left-1/2 w-full pl-24 pointer-events-none z-0">
          <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 100 24" fill="none">
            <path
              d="M0,12 C30,12 70,12 100,12"
              stroke="#DFA07E" // clay-300
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* Illustration circle */}
      <div className="relative z-10 mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-cream-sunken mb-6">
        {illustration}
      </div>

      <h3 className="font-display font-medium text-ink-900 text-[22px] leading-tight mb-3">
        {title}
      </h3>

      <p className="font-sans text-[15px] text-ink-700 leading-[1.6] mb-8 max-w-[280px] mx-auto">
        {description}
      </p>

      {/* Features list */}
      <div className="mt-auto bg-cream-base rounded-[24px] p-5 text-left flex flex-col gap-3.5">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-600 text-cream-base [&_svg]:w-3.5 [&_svg]:h-3.5 [&_svg]:stroke-[2]">
              {feature.icon}
            </div>
            <span className="text-[14px] font-medium text-ink-900 leading-[1.4] mt-0.5">
              {feature.text}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
