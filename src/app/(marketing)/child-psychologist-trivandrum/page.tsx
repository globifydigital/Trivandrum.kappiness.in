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
  title: "Child Psychologist in Trivandrum - Kid & Teen Counselling | Kappiness",
  description:
    "Qualified child psychologists and adolescent therapists at Kappiness Vazhuthacaud. In-person therapy, learning assessments, and developmental guidance for kids & teenagers.",
  alternates: {
    canonical: "/child-psychologist-trivandrum",
  },
};

export default function ChildPsychologistTrivandrumPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Child Psychologist <br className="hidden sm:block" />
              in <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Licensed child psychologists and developmental therapists at Kappiness - Vazhuthacaud. In-person therapy & assessments for children & teens."
          trustText="✓ Child-Friendly Environment  ✓ Certified Clinicians  ✓ Parent Involvement"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Play therapy space at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <ServiceDetails
        coversTitle="Concerns We Address in Child & Teen Therapy"
        coversBullets={[
          "ADHD, autism spectrum, and learning difficulties (LD)",
          "Anxiety, separation anxiety, panic, and phobias",
          "School refusal, academic stress, and peer conflict",
          "Emotional regulation issues, anger outbursts, and tantrums",
          "Navigating parents' separation or family transitions",
          "Teen identity, self-esteem, and screen addiction support",
        ]}
        approachTitle="Our Kid-Friendly Approach to Therapy"
        approachParagraphs={[
          "At Kappiness, we understand that children do not express distress in the same way adults do. Our therapists utilize play therapy, art therapy, and cognitive-behavioral techniques tailored for younger minds.",
          "We focus on building a safe bond with the child, teaching them to identify and communicate emotions, and equipping parents with constructive behavioral coaching strategies. All sessions are conducted by qualified clinical and developmental specialists.",
        ]}
      />

      <BookingForm defaultService="child" />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />

      <Psychologists
        priorityIds={[
          "shahena-sharafudheen",
          "janet-mariyam-thomas",
          "wincy-bibi-sv",
          "renjini-tr",
          "sree-lakshmi"
        ]}
        title="Meet Our Child & Teen Specialists & Full Clinical Team"
        subtitle="Child and adolescent psychology specialists, backed by our complete team of licensed psychologists in Trivandrum."
      />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="child"
        headline={<>Child & Teen Therapy <span className="relative inline-block">FAQs<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Common questions about child psychology and developmental services in Trivandrum."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
