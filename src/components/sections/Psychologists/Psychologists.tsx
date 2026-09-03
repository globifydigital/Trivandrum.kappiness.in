"use client";
import { motion } from "framer-motion";
import { HeartHandshake, ArrowRight, ShieldCheck, Lock, CalendarDays, User, Home, Phone, CalendarCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { PsychologistCard } from "@/components/shared/Cards/PsychologistCard";
import { CTAButton } from "@/components/shared/CTAButton/CTAButton";
import { psychologistsData } from "@/data/psychologists";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";
import { staggerContainerFast, fadeInUpSm } from "@/animations/variants";

export interface PsychologistsProps {
  psychologistIds?: string[];
  priorityIds?: string[];
  title?: string;
  subtitle?: string;
}

export function Psychologists({ psychologistIds, priorityIds, title, subtitle }: PsychologistsProps) {
  // Always display all team members. If priority IDs are provided (or legacy psychologistIds),
  // show those specialists first followed by all remaining team members.
  const activePriorities = priorityIds || psychologistIds;
  let displayedPsychologists = psychologistsData;

  if (activePriorities && activePriorities.length > 0) {
    const prioritySet = new Set(activePriorities);
    const prioritized = psychologistsData.filter((p) => prioritySet.has(p.id));
    const remaining = psychologistsData.filter((p) => !prioritySet.has(p.id));
    displayedPsychologists = [...prioritized, ...remaining];
  }

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative" id="psychologists">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          variant="centered"
          label="Expert Care You Can Trust"
          labelVariant="chip"
          labelIcon={<HeartHandshake />}
          headline={title || "Meet Our Licensed Psychologists"}
          subheading={subtitle || "Experienced, compassionate and here to help you heal. Choose a psychologist who understands you."}
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16"
        >
          {displayedPsychologists.map((psychologist) => (
            <PsychologistCard
              key={psychologist.id}
              id={psychologist.id}
              name={psychologist.name}
              title={psychologist.title}
              degree={psychologist.degree}
              experience={psychologist.experience}
              imageSrc={psychologist.imageSrc}
              specializations={psychologist.specializations}
              languages={psychologist.languages}
              sessionTypes={psychologist.sessionTypes}
            />
          ))}
        </motion.div>



        {/* Bottom Trust/Feature Strip */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpSm}
          className="mt-20 bg-white rounded-[24px] shadow-[var(--shadow-xs)] border border-transparent p-6 lg:px-10 lg:py-8 flex flex-col xl:flex-row gap-10 items-center xl:items-stretch"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 xl:gap-8 flex-grow w-full">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-3">
                <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="font-sans font-semibold text-ink-900 text-[14px] leading-tight mb-1.5">Licensed & Verified<br/>Professionals</div>
              <div className="font-sans text-[12px] text-ink-500 leading-tight">All our psychologists are<br/>licensed and experienced</div>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-3">
                <Lock className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="font-sans font-semibold text-ink-900 text-[14px] leading-tight mb-1.5">100% Confidential<br/>& Secure</div>
              <div className="font-sans text-[12px] text-ink-500 leading-tight">Your privacy is our<br/>highest priority</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-3">
                <CalendarDays className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="font-sans font-semibold text-ink-900 text-[14px] leading-tight mb-1.5">Flexible Scheduling</div>
              <div className="font-sans text-[12px] text-ink-500 leading-tight mt-1.5">Book sessions at times<br/>that work for you</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-3">
                <User className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="font-sans font-semibold text-ink-900 text-[14px] leading-tight mb-1.5">Personalized Care</div>
              <div className="font-sans text-[12px] text-ink-500 leading-tight mt-1.5">Tailor sessions at times<br/>to your unique needs</div>
            </div>

            <div className="flex flex-col items-center text-center col-span-2 md:col-span-1">
              <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center mb-3">
                <Home className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div className="font-sans font-semibold text-ink-900 text-[14px] leading-tight mb-1.5">Convenient & Accessible</div>
              <div className="font-sans text-[12px] text-ink-500 leading-tight mt-1.5">Connect from the comfort<br/>of your home</div>
            </div>
          </div>

          {/* CTA Block on the right */}
          <div className="xl:border-l xl:border-ink-100 xl:pl-10 flex flex-col justify-center items-center xl:items-start shrink-0">
             <h3 className="font-display font-medium text-ink-900 text-[22px] leading-tight mb-1 text-center xl:text-left">
               Ready to take the<br/>first step?
             </h3>
             <p className="font-sans text-[14px] text-ink-700 mb-5 text-center xl:text-left">We're here for you.</p>
             
             <CTAButton
               href={`tel:${contact.phone}`}
               variant="primary"
               leadingIcon={<Phone className="h-5 w-5" strokeWidth={1.75} />}
               trailingIcon={<ArrowRight strokeWidth={1.75} />}
               onClick={() =>
                 track("phone_click", {
                   cta_id: "psychologists_section_call_now",
                   location: "psychologists",
                   cta_label: "Call Now",
                   cta_type: "phone",
                   destination: `tel:${contact.phone}`,
                   phone_number: contact.phone,
                 })
               }
             >
               Call Now
             </CTAButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
