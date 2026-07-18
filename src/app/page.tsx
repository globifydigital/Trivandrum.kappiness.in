import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services/Services";
import { HowItWorks } from "@/components/sections/HowItWorks/HowItWorks";
import { Psychologists } from "@/components/sections/Psychologists/Psychologists";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { MediaRecognition } from "@/components/sections/MediaRecognition/MediaRecognition";
import { WhyKappiness } from "@/components/sections/WhyKappiness/WhyKappiness";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { GlobalCTA } from "@/components/layout/GlobalCTA";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/sections/StickyMobileCTA";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export default function HomePage() {
  return (
    <main className="relative min-h-dvh bg-cream-base text-ink-900">
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-16 lg:pb-24">
        <Header />
        <Hero />
        <TrustBar />
      </div>
      <Services />
      <Psychologists />
      <HowItWorks />
      <Testimonials />
      <MediaRecognition />
      <WhyKappiness />
      <FAQ />
      <GlobalCTA />
      <Footer />
      
      {/* Sticky and Floating CTAs */}
      <StickyMobileCTA />
      <WhatsAppButton />
    </main>
  );
}
