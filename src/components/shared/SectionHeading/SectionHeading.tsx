"use client";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainerFast } from "@/animations/variants";

type SectionHeadingVariant = "left" | "centered" | "split";

interface SectionHeadingProps {
  label?: string;
  labelIcon?: ReactNode;
  labelVariant?: "default" | "with-icon" | "with-dot" | "with-line" | "chip";
  headline: ReactNode; // Allowing ReactNode to support italic words
  subheading?: ReactNode;
  variant?: SectionHeadingVariant;
  className?: string;
  cta?: ReactNode;
  id?: string;
}

export function SectionHeading({
  label,
  labelIcon,
  labelVariant = "default",
  headline,
  subheading,
  variant = "left",
  className,
  cta,
  id,
}: SectionHeadingProps) {
  const isCentered = variant === "centered";
  const isSplit = variant === "split";

  return (
    <motion.div
      variants={staggerContainerFast}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={cn(
        "flex flex-col mb-10 lg:mb-12",
        isCentered && "items-center text-center mx-auto max-w-[720px]",
        isSplit && "lg:flex-row lg:items-end lg:justify-between lg:gap-8",
        className
      )}
    >
      <div className={cn(isSplit && "lg:max-w-[28ch]")}>
        {label && (
          <motion.div
            variants={fadeInUp}
            className={cn(
              "flex items-center mb-3",
              isCentered && "justify-center"
            )}
          >
            <div
              className={cn(
                "flex items-center text-[12px] font-semibold uppercase tracking-[0.12em] leading-[1.2]",
                labelVariant === "chip"
                  ? "bg-sage-50 text-sage-700 px-3 py-1.5 rounded-full"
                  : "text-sage-700"
              )}
            >
              {labelVariant === "with-dot" && (
                <div className="w-1.5 h-1.5 rounded-full bg-sage-500 mr-2.5" />
              )}
              {labelIcon && (
                <span className="mr-2 text-sage-500 [&_svg]:w-[14px] [&_svg]:h-[14px]">
                  {labelIcon}
                </span>
              )}
              {label}
              {labelVariant === "with-line" && (
                <div className="w-10 h-px bg-ink-200 ml-3" />
              )}
            </div>
          </motion.div>
        )}

        <motion.h2
          id={id}
          variants={fadeInUp}
          className={cn(
            "font-display font-medium text-ink-900 tracking-[-0.015em] leading-[1.15]",
            "text-3xl sm:text-4xl lg:text-[40px]",
            !isCentered && !isSplit && "max-w-[28ch]"
          )}
        >
          {headline}
        </motion.h2>
      </div>

      {(subheading || cta) && (
        <motion.div
          variants={fadeInUp}
          className={cn(
            "mt-5",
            isSplit && "lg:mt-0 lg:max-w-[55ch] lg:text-right"
          )}
        >
          {subheading && (
            <p
              className={cn(
                "font-sans font-normal text-ink-700 text-lg leading-[1.6]",
                !isCentered && !isSplit && "max-w-[55ch]"
              )}
            >
              {subheading}
            </p>
          )}
          {cta && (
            <div className={cn("mt-4", isSplit && "lg:inline-flex lg:mt-6")}>
              {cta}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
