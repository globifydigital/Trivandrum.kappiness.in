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
import { HelpCircle, MessageSquareQuote, Lock, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Anxiety & Depression Counselling in Trivandrum | Kappiness",
  description:
    "Qualified psychologists at Kappiness Vazhuthacaud. Safe, in-person therapy to help you overcome anxiety, panic attacks, depression, chronic stress, and emotional burnout.",
  alternates: {
    canonical: "/depression-anxiety-counselling-trivandrum",
  },
};


export default function DepressionAnxietyCounsellingTrivandrumPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Anxiety & Depression <br className="hidden sm:block" />
              Counselling in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Licensed psychologists at Kappiness - Vazhuthacaud. Personalised, in-person therapy to help you manage anxiety, stress, panic, and depression."
          trustText="✓ Evidence-Based CBT & ACT  ✓ Private & Confidential  ✓ In-Person Consultations"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Calming and safe consulting room at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="What We Address in Therapy"
        coversBullets={[
          "Generalized anxiety and constant overthinking",
          "Sudden panic attacks and physical chest tightness/hyperventilation",
          "Depression, persistent sadness, and lack of energy/motivation",
          "Social anxiety and fear of judgment or public spaces",
          "Obsessive-Compulsive Disorder (OCD) and phobias",
          "Chronic work stress, life transitions, and emotional burnout",
        ]}
        approachTitle="Our Scientific & Healing Approach"
        approachParagraphs={[
          "We utilize scientifically validated therapeutic approaches, including Cognitive Behavioral Therapy (CBT), Acceptance and Commitment Therapy (ACT), and mindfulness techniques.",
          "Our therapists work collaboratively with you to trace origin loops, build daily self-regulation strategies, and restore a sense of balance. Sessions are available in Malayalam, English, and Tamil.",
        ]}
      />

      <BookingForm defaultService="individual" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        priorityIds={[
          "shahena-sharafudheen",
          "amal-sujith",
          "wincy-bibi-sv",
          "anagha-ajith",
          "sree-lakshmi",
          "rakhi-krishnan"
        ]}
        title="Meet Our Anxiety & Mood Specialists & Full Clinical Team"
        subtitle="Licensed professionals specializing in depression and anxiety, backed by our full clinical team in Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="depression-anxiety"
        headline={<>Anxiety & Depression <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Common questions about therapy for anxiety, panic, depression, and stress."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
