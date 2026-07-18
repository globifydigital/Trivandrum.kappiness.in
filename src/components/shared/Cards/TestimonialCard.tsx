"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeInUpSm } from "@/animations/variants";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

export interface TestimonialCardProps {
  name: string;
  location: string;
  quote: string;
  imageSrc: string;
  rating?: number;
  className?: string;
}

export function TestimonialCard({
  name,
  location,
  quote,
  imageSrc,
  rating = 5,
  className,
}: TestimonialCardProps) {
  return (
    <motion.div
      variants={fadeInUpSm}
      className={cn(
        "relative flex flex-col p-8 rounded-[32px] bg-white shadow-[var(--shadow-card-rest)]",
        className
      )}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-cream-base">
            <Image
              src={imageSrc}
              alt={name}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-4 w-4",
                  i < rating
                    ? "fill-gold-500 text-gold-500"
                    : "fill-ink-200 text-ink-200"
                )}
                strokeWidth={0}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="font-sans text-[16px] text-ink-800 leading-[1.6] mb-8 flex-grow">
        "{quote}"
      </p>

      <div className="flex items-end justify-between mt-auto">
        <div>
          <div className="font-display font-medium text-ink-900 text-[18px]">
            {name}
          </div>
          <div className="font-sans text-[14px] text-ink-500 mt-0.5">
            {location}
          </div>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-50 text-sage-600">
          <Quote className="h-5 w-5 fill-current" strokeWidth={0} />
        </div>
      </div>
    </motion.div>
  );
}
