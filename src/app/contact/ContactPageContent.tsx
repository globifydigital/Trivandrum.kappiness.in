"use client";

import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Calendar, 
  ShieldCheck, 
  ExternalLink,
  Map
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FAQ } from "@/components/sections/FAQ/FAQ";
import { ContactForm } from "@/components/forms/ContactForm";
import { contact, nav, company } from "@/config/site";
import { fadeInUp, fadeInUpSm, staggerContainerFast } from "@/animations/variants";
import { track } from "@/lib/analytics";

export function ContactPageContent() {
  return (
    <main id="main-content" className="relative min-h-dvh bg-cream-base text-ink-700 font-sans selection:bg-clay-100 selection:text-clay-700">
      {/* Dark Header Wrapper */}
      <div className="bg-gradient-to-b from-[#6B3A2A] to-[#42210B] pb-4">
        <Header />
      </div>

      {/* Hero Section */}
      <section className="bg-cream-raised border-b border-cream-sunken py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-sage-700 mb-4 block leading-[1.2]">
              GET IN TOUCH
            </span>
            <h1 className="font-display font-medium text-ink-900 text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.1] mb-6">
              Let's Start Your <span className="italic text-clay-500">Healing</span> Journey
            </h1>
            <p className="font-sans font-normal text-ink-800 text-lg sm:text-xl leading-[1.6] max-w-[62ch] mx-auto">
              Have questions about appointments, our counseling services, or billing? Reach out to our 
              coordinators. We provide confidential guidance in English and Malayalam.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Details & Form */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Contact Cards & Map */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Trust Badge Bar */}
              <div className="flex flex-wrap items-center gap-4 bg-sage-50 border border-sage-200/60 rounded-2xl p-4.5">
                <ShieldCheck className="h-5 w-5 text-sage-600 shrink-0" />
                <div className="text-xs text-sage-800 font-medium">
                  Confidential Consultations by Licensed Clinical Psychologists
                </div>
              </div>

              {/* Contact Info Cards */}
              <div className="grid grid-cols-1 gap-6">
                
                {/* Phone & WhatsApp Card */}
                <div className="rounded-2xl border border-cream-sunken bg-white p-6 shadow-[var(--shadow-card-rest)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-sage-50 border border-sage-100 flex items-center justify-center text-sage-600 shrink-0">
                      <Phone className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-3 w-full">
                      <div>
                        <h4 className="font-display font-medium text-ink-900 text-lg">Call or Text Us</h4>
                        <p className="text-sm text-ink-500 mt-0.5">Assistance available daily</p>
                      </div>
                      <div className="space-y-1">
                        <a 
                          href={`tel:${contact.phone}`} 
                          className="block text-ink-900 font-semibold text-base sm:text-lg hover:text-sage-600 transition-colors"
                        >
                          {contact.phoneDisplay}
                        </a>
                      </div>
                      <div className="flex flex-wrap gap-3 pt-2">
                        {/* WhatsApp CTA */}
                        <a
                          href={contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            track("whatsapp_click", {
                              cta_id: "contact_page_whatsapp",
                              location: "contact_page",
                              cta_label: "WhatsApp Chat",
                              cta_type: "whatsapp",
                              destination: contact.whatsappHref,
                            })
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20ba56] transition-all active:scale-[0.98]"
                        >
                          <MessageSquare className="h-4.5 w-4.5" />
                          <span>WhatsApp Chat</span>
                        </a>
                        {/* Call Now CTA */}
                        <a
                          href={`tel:${contact.phone}`}
                          onClick={() =>
                            track("phone_click", {
                              cta_id: "contact_page_call_now",
                              location: "contact_page",
                              cta_label: "Call Now",
                              cta_type: "phone",
                              destination: `tel:${contact.phone}`,
                              phone_number: contact.phone,
                            })
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-500 text-white text-xs font-semibold hover:bg-sage-600 transition-all active:scale-[0.98]"
                        >
                          <Phone className="h-4.5 w-4.5" />
                          <span>Call Now</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email & Business Hours */}
                <div className="rounded-2xl border border-cream-sunken bg-white p-6 shadow-[var(--shadow-card-rest)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-sage-50 border border-sage-100 flex items-center justify-center text-sage-600 shrink-0">
                      <Mail className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display font-medium text-ink-900 text-lg">Email & Hours</h4>
                      <div className="space-y-1">
                        <a 
                          href={`mailto:${contact.email}`} 
                          onClick={() =>
                            track("email_click", {
                              cta_id: "contact_page_email",
                              location: "contact_page",
                              cta_label: "Email Kappiness",
                              cta_type: "external",
                              destination: `mailto:${contact.email}`,
                            })
                          }
                          className="block text-ink-900 font-semibold text-base hover:text-sage-600 transition-colors break-all"
                        >
                          {contact.email}
                        </a>
                        <div className="flex items-center gap-2 text-sm text-ink-500 pt-1">
                          <Clock className="h-4 w-4 text-ink-400" />
                          <span>{contact.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address Card */}
                <div className="rounded-2xl border border-cream-sunken bg-white p-6 shadow-[var(--shadow-card-rest)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-sage-50 border border-sage-100 flex items-center justify-center text-sage-600 shrink-0">
                      <MapPin className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display font-medium text-ink-900 text-lg">Clinical Office</h4>
                      <p className="text-sm text-ink-700 leading-relaxed">
                        {company.name}<br />
                        {company.address}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Google Map Placeholder (Styled Editorial Map Design) */}
              <div className="relative rounded-2xl border border-cream-sunken bg-cream-raised overflow-hidden shadow-sm aspect-video flex items-center justify-center p-6 text-center group">
                {/* Visual Map Accent Lines */}
                <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#5b8250_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
                <div className="absolute top-1/2 left-1/3 w-40 h-px bg-sage-300 rotate-12" />
                <div className="absolute top-1/3 left-1/2 w-32 h-px bg-sage-300 -rotate-45" />
                
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-sage-100 border border-sage-200 flex items-center justify-center text-sage-600 shadow-sm animate-pulse">
                    <Map className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h5 className="font-display font-medium text-ink-900 text-base">Google Maps Location</h5>
                    <p className="text-xs text-ink-500 mt-0.5">{company.addressShort}</p>
                  </div>
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(company.address)}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() =>
                      track("cta_click", {
                        cta_id: "contact_page_maps",
                        location: "contact_page",
                        cta_label: "View on Google Maps",
                        cta_type: "navigation",
                        destination: `https://maps.google.com/?q=${encodeURIComponent(company.address)}`,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sage-700 hover:text-clay-600 transition-colors bg-white px-3 py-1.5 rounded-full border border-cream-sunken shadow-sm mt-1"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Quick Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <Footer />
    </main>
  );
}
