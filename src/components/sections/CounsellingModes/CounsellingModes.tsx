"use client";

import { Monitor, MapPin, Home, Leaf, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { CTAButton } from "@/components/shared/CTAButton";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";

interface ModeCard {
  title: string;
  tag: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  badgeColor: string;
  textColor: string;
}

const modes: ModeCard[] = [
  {
    title: "Online Counselling",
    tag: "Flexible & Secure",
    description: "Get professional, licensed therapy from the absolute comfort and privacy of your own home, anywhere in Kerala.",
    icon: Monitor,
    features: [
      "Secure, end-to-end encrypted video/audio calls",
      "No travel or commute time required",
      "Highly flexible evening & weekend slots",
      "Ideal for busy professionals, students, & parents"
    ],
    badgeColor: "bg-sage-50 text-sage-700 border-sage-100",
    textColor: "text-sage-700"
  },
  {
    title: "Offline / In-Person",
    tag: "Café-Style Clinic",
    description: "Visit our warm, stigma-free consulting spaces in Trivandrum designed to feel cozy, inviting, and entirely safe.",
    icon: MapPin,
    features: [
      "Located at Vazhuthacaud (EVRA 325 A, Jagathy)",
      "Premium, private consulting rooms (no waiting rooms)",
      "Dedicated face-to-face interaction with therapist",
      "Ample parking space and easy road access"
    ],
    badgeColor: "bg-clay-50 text-clay-700 border-clay-100",
    textColor: "text-clay-600"
  },
  {
    title: "Home Visit Therapy",
    tag: "Personalised Care",
    description: "For clients with mobility limitations, senior citizens, or those who require support in their personal living spaces.",
    icon: Home,
    features: [
      "Qualified psychologist visits your home directly",
      "Maximum physical ease and comfort for the client",
      "Available within Trivandrum city limits",
      "Ideal for elderly care, severe anxiety, or bed rest cases"
    ],
    badgeColor: "bg-cream-sunken text-ink-700 border-ink-200",
    textColor: "text-ink-700"
  }
];

export function CounsellingModes() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-cream-raised relative overflow-hidden" id="counselling-modes">
      {/* Subtle decorative elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none select-none">
        <Leaf className="h-96 w-96 text-sage-900 rotate-90" />
      </div>

      <div className="mx-auto max-w-[1280px] relative z-10">
        <SectionHeading
          variant="centered"
          label="Counselling Formats"
          labelVariant="chip"
          labelIcon={<Leaf className="fill-current text-sage-600" />}
          headline={
            <>
              Therapy Formats That Fit <span className="text-clay-600 italic">Your Life</span>
            </>
          }
          subheading="Choose the format that is most comfortable and convenient for you. We maintain the highest clinical standards across all delivery modes."
        />

        {/* 3-column Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16">
          {modes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between p-8 bg-white border border-ink-100 rounded-[28px] shadow-sm transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-md hover:border-sage-200"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex justify-between items-start mb-6">
                    <span className={`text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border ${mode.badgeColor}`}>
                      {mode.tag}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-50 text-sage-600 transition-colors group-hover:bg-sage-600 group-hover:text-white duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Card Title & Description */}
                  <h3 className="font-display font-medium text-ink-900 text-2xl mb-4 group-hover:text-clay-600 transition-colors">
                    {mode.title}
                  </h3>
                  <p className="font-sans text-[15px] text-ink-700 leading-relaxed mb-6">
                    {mode.description}
                  </p>

                  {/* Bullet features list */}
                  <ul className="space-y-3.5 mb-8 border-t border-ink-50 pt-6">
                    {mode.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-700">
                        <span className={`inline-block mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0 bg-clay-500`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action inside card */}
                <div className="pt-2">
                  <CTAButton
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    className="w-full justify-center group-hover:bg-clay-600 group-hover:text-white group-hover:border-clay-600 transition-all duration-350"
                    onClick={() =>
                      track("whatsapp_click", {
                        cta_id: `counselling_mode_whatsapp_${mode.title.toLowerCase().replace(/\s+/g, "_")}`,
                        location: "counselling_modes",
                        cta_label: `Book ${mode.title}`,
                        cta_type: "whatsapp",
                        destination: contact.whatsappHref,
                      })
                    }
                  >
                    <span className="flex items-center gap-1.5">
                      Book {mode.title}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CTAButton>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
