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
  title: "Couple Counselling in Trivandrum - Marriage Therapy | Kappiness",
  description:
    "Expert marriage and relationship counselling in Trivandrum. In-person sessions at Vazhuthacaud with licensed couples therapists. Rebuild trust, communication, and intimacy.",
  alternates: {
    canonical: "/couple-counselling-trivandrum",
  },
};


export default function CoupleCounsellingTrivandrumPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Couple Counselling <br className="hidden sm:block" />
              in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Licensed couples therapists and marriage counsellors at Kappiness - Vazhuthacaud, Thiruvananthapuram. Same-week in-person sessions."
          trustText="✓ Gottman & EFT Modalities  ✓ Private & Confidential  ✓ In-Person Sessions"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Safe, comfortable counseling room at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="What Relationship Counselling Helps With"
        coversBullets={[
          "Communication breakdowns and frequent arguments",
          "Rebuilding trust after infidelity or deceit",
          "Premarital preparation and alignment on future goals",
          "Resolving conflicts regarding family or parenting issues",
          "Navigating feelings of emotional disconnect or fading intimacy",
          "Support through separation, reconciliation, or divorce decisions",
        ]}
        approachTitle="Our Approach to Couple Counselling"
        approachParagraphs={[
          "At Kappiness, couples therapy is conducted in a structured, non-judgmental environment. We employ elements of the Gottman Method and Emotionally Focused Therapy (EFT) to evaluate the dynamics of your partnership.",
          "Our therapists focus on identifying negative interaction patterns and teaching practical skills to cultivate fondness, manage conflicts productively, and repair emotional ruptures. Sessions are available in Malayalam, English, and Tamil.",
        ]}
      />

      <BookingForm defaultService="couple" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        priorityIds={[
          "shahena-sharafudheen",
          "janet-mariyam-thomas",
          "wincy-bibi-sv",
          "anagha-ajith",
          "akhil-gl",
          "dr-vs-ananthakrishnan"
        ]}
        title="Meet Our Couples & Marriage Specialists & Full Clinical Team"
        subtitle="Licensed relationship counsellors, backed by our complete team of licensed psychologists and psychiatrists in Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="couple"
        headline={<>Relationship Therapy <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Common questions about couples and relationship counselling in Trivandrum."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
