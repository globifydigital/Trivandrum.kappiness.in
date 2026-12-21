import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/TrustBar";
import { ServiceDetails } from "@/components/sections/Services/ServiceDetails";
import { Psychologists } from "@/components/sections/Psychologists/Psychologists";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { GlobalCTA } from "@/components/layout/GlobalCTA";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/sections/StickyMobileCTA";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { BookingForm } from "@/components/sections/BookingForm/BookingForm";
import { WhyKappiness } from "@/components/sections/WhyKappiness/WhyKappiness";
import { CounsellingModes } from "@/components/sections/CounsellingModes/CounsellingModes";
import { MediaRecognition } from "@/components/sections/MediaRecognition/MediaRecognition";

export const metadata: Metadata = {
  title: "Sleep Therapy & Insomnia Counselling in Trivandrum | Kappiness",
  description:
    "Scientific support for insomnia, sleep anxiety, and chronic sleep problems at Kappiness Vazhuthacaud. Personalised counselling using CBT-I (Cognitive Behavioral Therapy for Insomnia).",
  alternates: {
    canonical: "/sleep-therapy-trivandrum",
  },
};

export default function SleepTherapyPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Sleep Therapy <br className="hidden sm:block" />
              in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Struggling with insomnia, racing thoughts at night, or irregular sleep cycles? Our licensed therapists at Vazhuthacaud help you restore natural, restful sleep patterns."
          trustText="✓ CBT-I (Cognitive Behavioral Therapy for Insomnia)  ✓ Medication-Free Support  ✓ Confidential Care"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Quiet and restorative space at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="Sleep Challenges & Concerns We Address"
        coversBullets={[
          "Difficulty falling asleep due to an overactive mind",
          "Frequent middle-of-the-night waking and inability to fall back asleep",
          "Sleep-related anxiety and fear of not getting enough sleep",
          "Chronic insomnia and daytime fatigue or irritability",
          "Circadian rhythm disruptions and irregular sleep-wake schedules",
          "Stress-induced nightmares and sleep disturbances",
        ]}
        approachTitle="Our Medication-Free Sleep Approach"
        approachParagraphs={[
          "We focus on Cognitive Behavioral Therapy for Insomnia (CBT-I), the gold-standard, non-pharmacological treatment recommended by medical associations globally. Our therapists address the mental barriers, habits, and anxieties that prevent your body from sleeping naturally.",
          "Through structured sessions, we help you keep sleep logs, identify triggers, rebuild healthy sleep hygiene, and implement relaxation techniques to quiet your nervous system before bed. Let's work together to bring back restful nights.",
        ]}
      />

      <BookingForm defaultService="sleep" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        priorityIds={[
          "shahena-sharafudheen",
          "renjini-tr",
          "janet-mariyam-thomas",
          "wincy-bibi-sv"
        ]}
        title="Meet Our Sleep Therapy Specialists & Full Clinical Team"
        subtitle="Specialized insomnia and cognitive therapy professionals, backed by our full team of licensed psychologists in Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="depression-anxiety"
        headline={
          <>
            Sleep Therapy <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span>
          </>
        }
        subheading="Common questions about sleep therapy and insomnia counselling at Kappiness."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
