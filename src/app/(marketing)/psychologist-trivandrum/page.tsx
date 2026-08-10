import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services/Services";
import { HowItWorks } from "@/components/sections/HowItWorks/HowItWorks";
import { Psychologists } from "@/components/sections/Psychologists/Psychologists";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { MediaRecognition } from "@/components/sections/MediaRecognition/MediaRecognition";
import { WhyKappiness } from "@/components/sections/WhyKappiness/WhyKappiness";
import { CounsellingModes } from "@/components/sections/CounsellingModes/CounsellingModes";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { GlobalCTA } from "@/components/layout/GlobalCTA";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/sections/StickyMobileCTA";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { BookingForm } from "@/components/sections/BookingForm/BookingForm";
import { ClinicSpace } from "@/components/sections/ClinicSpace/ClinicSpace";
import { TRIVANDRUM_FAQS, TRIVANDRUM_SERVICES } from "@/data/trivandrum-campaign";

export const metadata: Metadata = {
  title: "Psychologist in Trivandrum - Book Appointment | Kappiness",
  description:
    "Licensed psychologists and counsellors at Kappiness Vazhuthacaud, Trivandrum. Same-week in-person counselling for anxiety, depression, relationships, and child therapy.",
  alternates: {
    canonical: "/psychologist-trivandrum",
  },
};

export default function PsychologistTrivandrumHubPage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero
          title={
            <>
              Psychologist in <br className="hidden sm:block" />
              <span className="text-clay-200">Trivandrum</span>
            </>
          }
          subtitle="Licensed psychologists and counsellors at Kappiness - Vazhuthacaud, Thiruvananthapuram. In-person sessions, same-week appointments available."
          trustText="✓ Licensed & Qualified Therapists  ✓ Private & Confidential  ✓ Sessions in Malayalam, English & Tamil"
          imageSrc="/images/backgrounds/armchair-cta.png"
          altText="Welcoming physical therapy environment at Kappiness Trivandrum"
          showFloatingCards={false}
        />
        <StatsBar />
      </div>

      <BookingForm />

      <Services
        campaign="trivandrum"
        headline={<>What We <span className="relative inline-block">Help With<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Our licensed psychologists in Trivandrum work with adults, couples, children, and families across a range of concerns."
      />

      <WhyKappiness campaign="trivandrum" />

      <CounsellingModes />
      
      <Psychologists />

      <ClinicSpace />

      <HowItWorks />

      <Testimonials />

      <MediaRecognition />

      <FAQ
        campaign="trivandrum"
        headline={<>Common <span className="relative inline-block">Questions<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Everything you need to know about our psychological and counselling services in Thiruvananthapuram."
      />

      <GlobalCTA />
      
      <Footer />

      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
