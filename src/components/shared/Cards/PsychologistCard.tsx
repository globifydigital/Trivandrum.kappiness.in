"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUpSm } from "@/animations/variants";
import { Heart, BadgeCheck, Globe, Video } from "lucide-react";
import Image from "next/image";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";

const MAX_VISIBLE_CHIPS = 4;

export interface PsychologistCardProps {
  id: string;
  name: string;
  title: string;
  degree: string;
  experience: string;
  imageSrc: string;
  specializations: string[];
  languages: string[];
  sessionTypes: string[];
  className?: string;
}

export function PsychologistCard({
  id,
  name,
  title,
  degree,
  experience,
  imageSrc,
  specializations,
  languages,
  sessionTypes,
  className,
}: PsychologistCardProps) {
  const visibleChips = specializations.slice(0, MAX_VISIBLE_CHIPS);
  const hiddenCount = Math.max(0, specializations.length - MAX_VISIBLE_CHIPS);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(true);
  const popoverWrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!popoverOpen) return;
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const POPOVER_WIDTH = 264;
      const SAFE_MARGIN = 16;
      // Right-anchored popover extends from trigger.right leftward.
      // If it would overflow the viewport left edge, flip to left-anchored.
      setAlignRight(rect.right - POPOVER_WIDTH >= SAFE_MARGIN);
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!popoverWrapperRef.current?.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopoverOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [popoverOpen]);

  return (
    <motion.div
      variants={fadeInUpSm}
      className={cn(
        "relative flex flex-col rounded-[24px] bg-white shadow-[var(--shadow-card-rest)]",
        "transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[24px] bg-cream-sunken">
        <Image
          src={imageSrc}
          alt={name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {experience && (
          <div className="absolute top-4 left-4 flex items-center rounded-full bg-ink-900/70 backdrop-blur-md px-3 py-1.5 text-[12px] font-medium text-white">
            {experience}
          </div>
        )}
        <button
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-ink-500 transition-colors hover:text-clay-500"
          aria-label="Save to favorites"
        >
          <Heart className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>

      <div className="flex flex-col p-6 flex-grow">
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-display font-medium text-ink-900 text-[22px]">
              {name}
            </h3>
            <BadgeCheck className="h-5 w-5 text-sage-600" strokeWidth={2} />
          </div>
          <div className="font-sans text-[15px] text-ink-800 font-medium mb-0.5">
            {title}
          </div>
          {degree && (
            <div className="font-sans text-[14px] text-clay-500">
              {degree}
            </div>
          )}
        </div>

        <div className="mb-5">
          <div className="font-sans text-[13px] font-semibold text-ink-900 mb-2.5">
            Specializations
          </div>
          <div className="flex min-h-[3.75rem] flex-wrap items-start gap-2">
            {visibleChips.map((spec, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-full bg-cream-base px-2.5 py-1 text-[12px] font-medium text-ink-700"
              >
                {spec}
              </span>
            ))}
            {hiddenCount > 0 && (
              <div ref={popoverWrapperRef} className="relative inline-flex">
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={popoverOpen}
                  aria-haspopup="dialog"
                  aria-controls={`spec-more-${id}`}
                  onClick={() => setPopoverOpen((v) => !v)}
                  onMouseEnter={() => setPopoverOpen(true)}
                  onFocus={() => setPopoverOpen(true)}
                  className="inline-flex items-center rounded-full border border-sage-200 bg-sage-50 px-2.5 py-1 text-[12px] font-semibold text-sage-700 transition-colors hover:border-sage-300 hover:bg-sage-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  +{hiddenCount} more
                </button>
                <AnimatePresence>
                  {popoverOpen && (
                    <motion.div
                      id={`spec-more-${id}`}
                      role="dialog"
                      aria-label={`All specializations for ${name}`}
                      onMouseLeave={() => setPopoverOpen(false)}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                      className={cn(
                        "absolute top-full z-30 mt-2 w-[264px] rounded-2xl border border-cream-sunken bg-white p-4 shadow-[var(--shadow-card-hover)]",
                        alignRight ? "right-0" : "left-0",
                      )}
                    >
                      <div className="mb-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-500">
                        All Specializations
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {specializations.map((spec, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center rounded-full bg-cream-base px-2.5 py-1 text-[12px] font-medium text-ink-700"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-6 mt-auto">
          <div className="flex items-start gap-2.5">
            <Globe className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" strokeWidth={2} />
            <span className="font-sans text-[14px] text-ink-700">
              Languages: {languages.join(", ")}
            </span>
          </div>
          {sessionTypes && sessionTypes.length > 0 && (
            <div className="flex items-start gap-2.5">
              <Video className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" strokeWidth={2} />
              <span className="font-sans text-[14px] text-ink-700">
                {sessionTypes.join(" & ")}
              </span>
            </div>
          )}
        </div>

        <a
          href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi, I would like to consult with ${name}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            const specificHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi, I would like to consult with ${name}.`)}`;
            track("whatsapp_click", {
              cta_id: `psychologist_card_whatsapp_${id}`,
              location: "psychologists",
              cta_label: `Chat on WhatsApp with ${name}`,
              cta_type: "whatsapp",
              destination: specificHref,
              card_id: id,
              psychologist_name: name,
            });
          }}
          className="inline-flex items-center justify-center gap-2.5 w-full h-12 px-6 rounded-full bg-[#25D366] text-white font-medium text-[15px] shadow-sm hover:bg-[#20ba5a] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <WhatsAppMark className="h-5 w-5 text-white fill-white" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </motion.div>
  );
}
