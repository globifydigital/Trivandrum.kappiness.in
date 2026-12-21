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
  title: "OCD & Phobia Therapy in Trivandrum - ERP & CBT Specialist | Kappiness",
  description:
    "Expert counselling for Obsessive-Compulsive Disorder (OCD), intrusive thoughts, and specific phobias at Kappiness Vazhuthacaud. Therapy using ERP (Exposure and Response Prevention).",
  alternates: {
    canonical: "/ocd-counselling-trivandrum",
  },
};

export default function OcdCounsellingPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              OCD & Phobias <br className="hidden sm:block" />
              Therapy in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Tired of unwanted thoughts, repetitive habits, or intense phobias? Our licensed clinical psychologists at Vazhuthacaud provide specialised, scientific therapy to help you break free."
          trustText="✓ ERP (Exposure & Response Prevention) Specialists  ✓ Evidence-Based CBT  ✓ 100% Confidential"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Safe, structured consulting room at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="OCD & Phobia Concerns We Address"
        coversBullets={[
          "Intrusive thoughts, obsessions, and mental looping",
          "Repetitive behaviors, checking habits, and cleaning compulsions",
          "Fear of contamination, illness, or harm coming to loved ones",
          "Specific phobias (fear of heights, flying, needles, social situations, etc.)",
          "Pure O (purely obsessional OCD without obvious physical compulsions)",
          "Panic and avoidance behaviors related to specific triggers",
        ]}
        approachTitle="Our Specialized ERP & CBT Protocol"
        approachParagraphs={[
          "We offer structured Exposure and Response Prevention (ERP) and Cognitive Behavioral Therapy (CBT) protocols, which are widely recognized as the most effective treatments for OCD and anxiety disorders.",
          "Our therapists help you face intrusive thoughts and anxiety triggers in a gradual, supportive environment, teaching you how to resist compulsions. Over time, your brain learns that the feared outcomes will not happen, reducing distress and restoring control over your life.",
        ]}
      />

      <BookingForm defaultService="ocd" />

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
        title="Meet Our OCD Specialists & Full Clinical Team"
        subtitle="Specialized clinical psychologists and our complete team of licensed therapists at Kappiness Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="depression-anxiety"
        headline={
          <>
            OCD & Phobia <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span>
          </>
        }
        subheading="Common questions about OCD treatment, phobia therapy, and ERP protocols in Trivandrum."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
