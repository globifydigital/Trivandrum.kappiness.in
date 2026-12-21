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
  title: "Grief & Trauma Therapy in Trivandrum | Kappiness",
  description:
    "Compassionate, trauma-informed therapy and grief counselling at Kappiness Vazhuthacaud. Support for PTSD, bereavement, loss, and emotional healing.",
  alternates: {
    canonical: "/grief-trauma-therapy-trivandrum",
  },
};

export default function GriefTraumaPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Grief & Trauma <br className="hidden sm:block" />
              Counselling in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Processing a painful loss, past trauma, or sudden life crisis? Our compassionate, licensed therapists at Vazhuthacaud provide a gentle, safe space to heal."
          trustText="✓ Trauma-Informed Care  ✓ Bereavement & Loss Support  ✓ Safe & Gentle Environment"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Gentle, comforting counselling room at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="Grief & Trauma Challenges We Support"
        coversBullets={[
          "Bereavement, mourning, and processing the loss of a loved one",
          "Post-Traumatic Stress Disorder (PTSD) and trauma recovery",
          "Emotional impact of childhood trauma or adverse experiences",
          "Processing relationship breakdown, divorce, or major life changes",
          "Compassion fatigue, caregiver stress, and secondary trauma",
          "Complex grief, sudden losses, and finding meaning after tragedy",
        ]}
        approachTitle="Our Compassionate & Safe Healing Journey"
        approachParagraphs={[
          "Healing from trauma or grief is a deeply personal journey that cannot be rushed. Our clinical psychologists use trauma-informed approaches, combining cognitive restructuring with somatic techniques, acceptance and commitment therapy (ACT), and narrative therapies.",
          "We offer a safe space where you can express difficult emotions without judgment. We focus on rebuilding safety, managing triggers, integrating past experiences, and helping you gradually move forward with support.",
        ]}
      />

      <BookingForm defaultService="grief" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        priorityIds={[
          "shahena-sharafudheen",
          "renjini-tr",
          "janet-mariyam-thomas",
          "sree-lakshmi",
          "wincy-bibi-sv"
        ]}
        title="Meet Our Grief & Trauma Therapists & Full Clinical Team"
        subtitle="Specialized trauma and bereavement care, backed by our complete team of licensed psychologists in Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="depression-anxiety"
        headline={
          <>
            Grief & Trauma <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span>
          </>
        }
        subheading="Common questions about bereavement support, trauma-informed therapy, and emotional healing."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
