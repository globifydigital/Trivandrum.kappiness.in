import { ShieldCheck, MonitorPlay, CalendarDays, MessageSquare, HeartHandshake, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";

const benefitsData = [
  {
    icon: ShieldCheck,
    title: "Completely Confidential",
    description: "Your privacy is our promise. Every session is 100% confidential and secure.",
  },
  {
    icon: MonitorPlay,
    title: "Easy Online Sessions",
    description: "Join secure video sessions from the comfort of your home, anytime, anywhere.",
  },
  {
    icon: CalendarDays,
    title: "Flexible Scheduling",
    description: "Morning, evening or weekend slots — choose a time that works best for you.",
  },
  {
    icon: MessageSquare,
    title: "Malayalam, English & Tamil Support",
    description: "Communicate in the language you feel most comfortable in.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description: "Personalized care plans tailored to your unique needs and goals.",
  },
  {
    icon: TrendingUp,
    title: "Proven & Effective",
    description: "Evidence-based therapies delivered by experienced professionals.",
  },
];

export function Benefits() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden bg-cream-base reveal-on-scroll" id="benefits">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Safe. Simple. Built Around You."
          labelVariant="chip"
          labelIcon={<ShieldCheck className="text-sage-600" />}
          headline={<>A Better Counselling Experience,<br className="hidden md:block"/> <span className="text-clay-600">Designed Around You.</span></>}
          subheading="We've made online counselling simple, secure and effective — so you can focus on what truly matters: your well-being."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mt-16">
          {benefitsData.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-[24px] p-6 lg:p-8 flex items-start gap-5 shadow-[var(--shadow-card-rest)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-[2px] transition-all duration-300"
              >
                <div className="h-14 w-14 shrink-0 rounded-full bg-sage-50 text-clay-700 flex items-center justify-center">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display font-medium text-ink-900 text-[18px] leading-tight mb-2">
                    {benefit.title}
                  </h3>
                  <div className="w-8 h-px bg-clay-200 mb-3"></div>
                  <p className="font-sans text-[14px] text-ink-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
