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
  title: "Family Counselling in Trivandrum - Family Therapy | Kappiness",
  description:
    "Licensed family counsellors and therapists at Kappiness Vazhuthacaud. In-person family therapy to resolve conflicts, improve communication, and strengthen bonds.",
  alternates: {
    canonical: "/family-counselling-trivandrum",
  },
};

export default function FamilyCounsellingTrivandrumPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Family Counselling <br className="hidden sm:block" />
              in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Licensed family therapists at Kappiness - Vazhuthacaud. In-person therapy to resolve family conflicts, improve parenting, and build stronger relationships."
          trustText="✓ Systemic Family Therapy  ✓ Certified Counsellors  ✓ Safe In-Person Space"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Cozy and private family therapy room at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="What We Address in Family Therapy"
        coversBullets={[
          "Persistent conflicts between parents and children or teenagers",
          "Navigating major life transitions (loss, divorce, relocation)",
          "Generational conflicts and breakdown in communication",
          "Parenting guidance, setting healthy boundaries, and co-parenting support",
          "Resolving sibling rivalry or conflict within the household",
          "Supporting a family member dealing with illness or mental health concerns",
        ]}
        approachTitle="Our Systemic & Empathetic Approach"
        approachParagraphs={[
          "At Kappiness, we treat the family as an interconnected system. We help members examine communication styles, identify generational behavior patterns, and cultivate empathy for one another's perspectives.",
          "Our therapists aim to create a safe, neutral space where every family member can speak and feel heard, helping to establish healthy boundaries and rules. Sessions are conducted in Malayalam, English, and Tamil.",
        ]}
      />

      <BookingForm defaultService="family" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        psychologistIds={[
          "shahena-sharafudheen",
          "anna-maria-mathew",
          "renjini-tr",
          "akhil-gl"
        ]}
        title="Meet Our Family Therapists"
        subtitle="Licensed professionals in Trivandrum who specialize in family dynamics, parenting support, and systemic family counselling."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="family"
        headline={<>Family Therapy <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Common questions about family counselling and systemic therapy services in Thiruvananthapuram."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
