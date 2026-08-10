import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/TrustBar";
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
import { BookingForm } from "@/components/sections/BookingForm/BookingForm";
import { ClinicSpace } from "@/components/sections/ClinicSpace/ClinicSpace";

export default function HomePage() {
  return (
    <main id="main-content" className="relative min-h-dvh bg-cream-base text-ink-900">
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
        headline={<>Find Support for What <span className="relative inline-block">You're Going Through<div className="absolute -bottom-2 left-0 w-full h-2 bg-clay-200 -z-10 rounded-full"></div></span></>}
        subheading="Life can be challenging. You don't have to face it alone. Choose what you're struggling with and take the first step towards feeling better."
      />

      <WhyKappiness campaign="trivandrum" />
      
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
