"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarDays, Lock, Globe, Star, Check } from "lucide-react";
import {
  fadeInUpLg,
  staggerContainerFloating,
} from "@/animations/variants";
import { FloatingCard } from "./FloatingCard";

export function HeroVisual({
  imageSrc = "/images/hero/hero-therapist-primary.png",
  altText = "A licensed Kappiness psychologist smiling and waving during an online counselling session in Kerala",
  showFloatingCards = true,
}: {
  imageSrc?: string;
  altText?: string;
  showFloatingCards?: boolean;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[620px] lg:max-w-none flex items-center justify-center">
      {/* Large circle behind portrait */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="relative aspect-square w-[85%] rounded-full bg-[#F3EFE7]" />
      </div>

      {/* Portrait — No clipping, image has its own organic mask and decorations */}
      <motion.div
        variants={fadeInUpLg}
        className="relative aspect-square w-[90%]"
      >
        <Image
          src={imageSrc}
          alt={altText}
          fill
          priority
          sizes="(min-width: 1024px) 620px, 90vw"
          className="object-contain"
        />
      </motion.div>

      {/* Floating cards */}
      <motion.div
        variants={staggerContainerFloating}
        initial="hidden"
        animate="visible"
        className={`pointer-events-none absolute inset-0 lg:block ${showFloatingCards ? "" : "hidden"}`}
      >
        {/* Top-left — Today's Appointment */}
        <FloatingCard className="pointer-events-auto left-[-2%] top-[12%] w-[230px]">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-900 bg-transparent">
              <CalendarDays className="h-[18px] w-[18px] text-ink-900" strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-medium leading-tight text-ink-500">
                Today&apos;s Appointment
              </div>
              <div className="mt-1 font-display text-xl font-medium leading-none text-ink-900 tabular-nums">
                2:30 PM
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sage-50 px-2.5 py-1">
                <Check className="h-3 w-3 text-sage-600" strokeWidth={2.25} />
                <span className="text-[11px] font-medium text-sage-700">Confirmed</span>
              </div>
            </div>
          </div>
        </FloatingCard>

        {/* Top-right — Private Session */}
        <FloatingCard className="pointer-events-auto right-[-2%] top-[32%] w-[210px]">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3D5B4F]">
              <Lock className="h-4 w-4 text-cream-base" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold leading-tight text-ink-900">
                Private Session
              </div>
              <div className="mt-0.5 text-[11px] leading-tight text-ink-500">
                256-bit Encryption
              </div>
              <div className="mt-2 text-[11px] font-medium text-sage-700">
                100% Confidential
              </div>
            </div>
          </div>
        </FloatingCard>

        {/* Bottom-left — Available Languages */}
        <FloatingCard className="pointer-events-auto left-[28%] bottom-[0%] w-[190px]">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3D5B4F]">
              <Globe className="h-4 w-4 text-cream-base" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-medium leading-tight text-ink-500">
                Available Languages
              </div>
              <div className="mt-1 text-[14px] font-semibold leading-tight text-ink-900">
                Malayalam
              </div>
              <div className="text-[14px] font-semibold leading-tight text-ink-900">
                English
              </div>
            </div>
          </div>
        </FloatingCard>

        {/* Bottom-right — Rating */}
        <FloatingCard className="pointer-events-auto right-[0%] bottom-[12%] w-[190px]">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay-500">
              <Star className="h-4 w-4 fill-white text-white" strokeWidth={1} />
            </div>
            <div className="min-w-0">
              <div className="font-display text-2xl font-medium leading-none text-ink-900 tabular-nums">
                4.9
              </div>
              <div className="mt-1 text-[12px] leading-tight text-ink-500">
                Trusted by<br/>Kerala Families
              </div>
            </div>
          </div>
        </FloatingCard>
      </motion.div>
    </div>
  );
}
