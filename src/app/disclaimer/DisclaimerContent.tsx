"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Shield, 
  Lock, 
  CheckCircle, 
  AlertTriangle, 
  Users, 
  Scale, 
  Activity, 
  Globe, 
  FileText, 
  Mail,
  Info
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/config/site";

// Table of Contents sections
const SECTIONS = [
  { id: "scope-of-services", label: "1. Scope of Services", icon: Activity },
  { id: "professional-qualifications", label: "2. Qualified Professionals", icon: Users },
  { id: "non-emergency-services", label: "3. Non-Emergency Status", icon: Info },
  { id: "emergency-guidelines", label: "4. Emergency Action Plan", icon: AlertTriangle },
  { id: "no-guarantee-outcomes", label: "5. Clinical Outcomes", icon: CheckCircle },
  { id: "individual-variability", label: "6. Individual Results", icon: Scale },
  { id: "educational-information", label: "7. Educational Nature", icon: Globe },
  { id: "limitation-of-liability", label: "8. Legal Disclaimer", icon: Shield },
];

export function DisclaimerContent() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { 
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0.1 
      }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <main id="main-content" className="relative min-h-dvh bg-cream-base text-ink-700 font-sans selection:bg-clay-100 selection:text-clay-700">
      {/* Dark Header Wrapper */}
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B]">
        <Header />
      </div>

      {/* Hero Section */}
      <section className="bg-cream-raised border-b border-cream-sunken py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <div className="max-w-[800px]">
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-sage-700 mb-4 block leading-[1.2]">
              LEGAL LIMITATIONS
            </span>
            <h1 className="font-display font-medium text-ink-900 text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.1] mb-6">
              Professional <span className="italic text-clay-500">Disclaimer</span>
            </h1>
            <p className="font-sans font-normal text-ink-800 text-lg sm:text-xl leading-[1.6] max-w-[62ch] mb-4">
              Please read this disclaimer to understand the scope, credentials, and legal boundaries of the psychological 
              consultations and educational content provided by Kappiness.
            </p>
            <div className="inline-flex items-center gap-2 text-sm text-ink-500 font-medium bg-cream-sunken/40 px-4 py-2 rounded-full border border-cream-sunken/60">
              <span>Last updated: July 18, 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Layout */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Desktop Sticky Sidebar - Table of Contents */}
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-8 rounded-3xl border border-cream-sunken bg-white p-6 shadow-[var(--shadow-card-rest)] max-h-[85vh] overflow-y-auto">
                <h3 className="font-display font-medium text-ink-900 text-lg mb-6 flex items-center gap-2 px-2">
                  <FileText className="h-5 w-5 text-sage-500" strokeWidth={1.5} />
                  <span>On This Page</span>
                </h3>
                <nav className="space-y-1" aria-label="Table of Contents">
                  {SECTIONS.map(({ id, label, icon: Icon }) => {
                    const isActive = activeSection === id;
                    return (
                      <Link
                        key={id}
                        href={`#${id}`}
                        className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-sage-50 text-sage-700 shadow-sm"
                            : "text-ink-500 hover:bg-cream-base hover:text-ink-900"
                        }`}
                      >
                        <Icon 
                          className={`h-4.5 w-4.5 shrink-0 transition-colors duration-200 ${
                            isActive ? "text-sage-600" : "text-ink-400 group-hover:text-ink-700"
                          }`} 
                          strokeWidth={1.75} 
                        />
                        <span className="truncate">{label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main Disclaimer Content */}
            <div className="lg:col-span-8 flex flex-col space-y-16">
              
              {/* 1. Scope of Services */}
              <section id="scope-of-services" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Activity className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 1</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  1. Scope of Services
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Kappiness provides professional psychological counseling, therapy guidance, and emotional wellness consultations 
                    conducted entirely online via digital communication technology. 
                  </p>
                  <p>
                    Our services focus on helping clients work through anxiety, stress, relationship challenges, and general emotional wellbeing. 
                    These digital consultations are strictly scheduled and do not encompass physical clinical assessments, in-person care, 
                    or prescription medical treatments.
                  </p>
                </div>
              </section>

              {/* 2. Professional Qualifications */}
              <section id="professional-qualifications" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Users className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 2</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  2. Qualified Professionals
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    All online counseling sessions hosted on the Kappiness platform are conducted by qualified psychologists and mental health 
                    professionals. 
                  </p>
                  <p>
                    Each counselor holds verified academic degrees in psychology, clinical psychology, or counseling psychology, and operates 
                    in alignment with clinical ethics and professional guidelines. However, you acknowledge that our practitioners are independent 
                    professionals and online consultation does not establish a physical hospital-patient relationship.
                  </p>
                </div>
              </section>

              {/* 3. Non-Emergency Services */}
              <section id="non-emergency-services" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Info className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 3</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  3. Non-Emergency Status
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    <strong>Online consultations are not emergency services.</strong> The Kappiness platform, its booking system, its therapists, 
                    and its customer assistance lines are not equipped, designed, or legally structured to monitor, respond to, or address active, 
                    life-threatening psychiatric crises.
                  </p>
                  <p>
                    We do not offer 24-hour crisis monitoring, walk-in services, or immediate response coordinates. Online consultations must be 
                    scheduled in advance and occur strictly during designated, pre-booked session slots.
                  </p>
                </div>
              </section>

              {/* 4. Emergency Action Plan */}
              <section id="emergency-guidelines" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <AlertTriangle className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 4</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4 text-clay-600">
                  4. Emergency Action Guidelines
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  
                  {/* Emergency Critical Box */}
                  <div className="bg-clay-50/40 border border-clay-200/80 rounded-2xl p-6 my-6 shadow-[var(--shadow-card-rest)]">
                    <h4 className="font-display font-medium text-clay-700 text-lg mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-6 w-6 text-clay-600" />
                      <span>Action Required in Emergencies</span>
                    </h4>
                    <p className="text-sm text-ink-800 leading-relaxed font-sans mb-3 font-medium">
                      If you are experiencing a medical or psychiatric emergency — including active thoughts of self-harm, suicide, 
                      or violence — you must immediately contact local emergency services. Online counseling is not suitable 
                      for these situations.
                    </p>
                    <p className="text-xs text-ink-700 leading-relaxed font-sans">
                      Please dial the emergency help coordinates in India immediately: <strong>112</strong> or <strong>100</strong>, 
                      go to the nearest hospital emergency room, or call a dedicated national helpline such as 
                      <strong>KIRAN (1800-599-0019)</strong> or <strong>AASRA (91-9820466726)</strong>.
                    </p>
                  </div>

                  <p>
                    Kappiness should not be used as a replacement for emergency medical care, intensive psychiatric supervision, or hospital 
                    admission.
                  </p>
                </div>
              </section>

              {/* 5. Clinical Outcomes */}
              <section id="no-guarantee-outcomes" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <CheckCircle className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 5</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  5. Clinical Outcomes & Guarantees
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    While we maintain rigorous professional hiring standards and connect you with experienced therapists, 
                    <strong>Kappiness does not guarantee specific outcomes or clinical cures.</strong>
                  </p>
                  <p>
                    Mental health care is highly complex and depends on many individual variables, including your active engagement, 
                    history, environment, and personal commitment to implementing changes between sessions. No clinical results or 
                    behavioral resolutions are promised, implied, or guaranteed.
                  </p>
                </div>
              </section>

              {/* 6. Individual Results */}
              <section id="individual-variability" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Scale className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 6</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  6. Individual Variability
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    <strong>Individual treatment results will vary.</strong>
                  </p>
                  <p>
                    Testimonials, client reviews, and case examples shared on this Website represent individual subjective experiences 
                    and are for illustrative purposes only. They do not represent a guarantee, promise, or clinical representation 
                    that you will experience similar progress or results.
                  </p>
                </div>
              </section>

              {/* 7. Educational Nature */}
              <section id="educational-information" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Globe className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 7</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  7. Educational & Informational Nature of Web Content
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    All informational articles, texts, graphics, self-assessment questions, illustrations, and materials published on our Website 
                    are provided strictly for <strong>educational and general informational purposes</strong>.
                  </p>
                  <p>
                    This public content does not constitute formal diagnostic advice, psychiatric assessments, clinical treatment plans, 
                    or medical recommendations. Accessing our public articles or taking general screening tests does not establish 
                    a psychologist-client relationship. You should not rely on website articles to bypass consulting with a qualified professional.
                  </p>
                </div>
              </section>

              {/* 8. Legal Disclaimer */}
              <section id="limitation-of-liability" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Shield className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 8</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  8. Limitation of Liability & Governing Law
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    By using this Website, you acknowledge and agree that Kappiness, its founders, practitioners, and representatives 
                    hold no liability for decisions made or actions taken by you based on public website content or online consultations. 
                  </p>
                  <p>
                    This disclaimer and all interactions with Kappiness are governed by the <strong>laws of India</strong>. 
                    Any legal claims, actions, or disputes shall be subject to the exclusive jurisdiction of the courts located in 
                    <strong>{company.addressShort}</strong>.
                  </p>
                </div>
              </section>

            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
