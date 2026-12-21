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
  title: "Workplace Stress & Burnout Counselling in Trivandrum | Kappiness",
  description:
    "Professional counselling for executive stress, job burnout, career anxiety, and work-life balance at Kappiness Vazhuthacaud. Same-week appointments with licensed therapists.",
  alternates: {
    canonical: "/workplace-stress-counselling-trivandrum",
  },
};

export default function WorkplaceStressPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Workplace Stress <br className="hidden sm:block" />
              Counselling in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Feeling overwhelmed, exhausted, or stuck in your career? Our licensed psychologists at Vazhuthacaud help you manage burnout, set boundaries, and regain career clarity."
          trustText="✓ Expert Career Burnout Support  ✓ Confidential & Safe  ✓ In-Person Sessions"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Welcoming counseling space at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="Workplace Stress & Burnout Challenges We Treat"
        coversBullets={[
          "Chronic exhaustion, mental fatigue, and job burnout",
          "Anxiety regarding work performance, public speaking, or reviews",
          "Lack of motivation, career stagnation, and feeling 'stuck'",
          "Work-life imbalance and inability to switch off after hours",
          "Difficulties with team conflict, demanding bosses, or toxic environments",
          "Imposter syndrome and constant self-doubt in professional roles",
        ]}
        approachTitle="Our Evidence-Based Executive Support"
        approachParagraphs={[
          "We offer specialized counselling tailored for professionals, tech executives, and corporate workers in Trivandrum. Our therapists use cognitive behavioral therapy (CBT) and mindfulness-based stress reduction (MBSR) to equip you with practical tools to manage stress.",
          "Our sessions focus on helping you re-establish healthy boundaries, improve assertive communication, manage time anxiety, and realign with your personal and professional values. You don't have to carry the load alone.",
        ]}
      />

      <BookingForm defaultService="stress" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        priorityIds={[
          "shahena-sharafudheen",
          "janet-mariyam-thomas",
          "renjini-tr",
          "sree-lakshmi",
          "wincy-bibi-sv"
        ]}
        title="Meet Our Stress Management Specialists & Full Clinical Team"
        subtitle="Specialized corporate and burnout counselors, backed by our complete clinical team at Kappiness Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="depression-anxiety"
        headline={
          <>
            Workplace Stress <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span>
          </>
        }
        subheading="Common questions about stress counselling and corporate burnout recovery in Trivandrum."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
