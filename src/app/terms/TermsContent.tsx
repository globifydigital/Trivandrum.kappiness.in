"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Shield, 
  Lock, 
  CheckCircle, 
  Calendar, 
  AlertTriangle, 
  DollarSign, 
  Users, 
  Scale, 
  Activity, 
  Globe, 
  FileText, 
  Mail, 
  Clock,
  RefreshCw
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { company, contact } from "@/config/site";

// Table of Contents sections
const SECTIONS = [
  { id: "acceptance-of-terms", label: "1. Acceptance of Terms", icon: CheckCircle },
  { id: "online-consultation-policy", label: "2. Consultation Policy", icon: Activity },
  { id: "appointment-booking", label: "3. Appointment Booking", icon: Calendar },
  { id: "cancellation-policy", label: "4. Cancellation Policy", icon: Clock },
  { id: "rescheduling", label: "5. Rescheduling Policy", icon: RefreshCw },
  { id: "refund-policy", label: "6. Refund Policy", icon: DollarSign },
  { id: "user-responsibilities", label: "7. User Responsibilities", icon: Users },
  { id: "confidentiality", label: "8. Confidentiality", icon: Lock },
  { id: "emergency-disclaimer", label: "9. Emergency Disclaimer", icon: AlertTriangle },
  { id: "intellectual-property", label: "10. Intellectual Property", icon: Shield },
  { id: "website-usage", label: "11. Website Usage", icon: Globe },
  { id: "limitation-of-liability", label: "12. Limitation of Liability", icon: Scale },
  { id: "governing-law", label: "13. Governing Law (India)", icon: FileText },
  { id: "contact-information", label: "14. Contact Information", icon: Mail },
];

export function TermsContent() {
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
              AGREEMENT & POLICIES
            </span>
            <h1 className="font-display font-medium text-ink-900 text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.1] mb-6">
              Terms & <span className="italic text-clay-500">Conditions</span>
            </h1>
            <p className="font-sans font-normal text-ink-800 text-lg sm:text-xl leading-[1.6] max-w-[62ch] mb-4">
              Please read these terms carefully before scheduling a consultation or using our platform. 
              These rules define the agreement between you and Kappiness regarding our psychological care services.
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

            {/* Main Terms Content */}
            <div className="lg:col-span-8 flex flex-col space-y-16">
              
              {/* 1. Acceptance of Terms */}
              <section id="acceptance-of-terms" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <CheckCircle className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 1</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  1. Acceptance of Terms
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    By accessing, browsing, or using the <strong>Kappiness Online Consultation</strong> platform (the "Website," 
                    accessible at{" "}
                    <a href="https://onlineconsultation.kappiness.in" className="text-sage-600 hover:text-clay-600 font-medium underline">
                      onlineconsultation.kappiness.in
                    </a>
                    ) or scheduling a psychological consultation session, you acknowledge that you have read, understood, and agree 
                    to be legally bound by these Terms & Conditions.
                  </p>
                  <p>
                    These terms constitute a binding legal agreement between you ("User," "Client," or "you") and Kappiness. If you do 
                    not agree with any portion of these terms, please discontinue your access to the Website and do not book 
                    any consultations.
                  </p>
                </div>
              </section>

              {/* 2. Online Consultation Policy */}
              <section id="online-consultation-policy" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Activity className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 2</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  2. Online Consultation Policy
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Kappiness provides professional psychological counseling, therapy support, and online consultations. 
                    These consultations are conducted remotely using digital audio/video telecommunication tools.
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Service Nature:</strong> Online counseling relies on a collaborative relationship between you and a licensed, professional 
                      psychologist. While counseling has been proven highly effective in helping individuals work through anxiety, depression, 
                      and relationship stress, outcomes are not clinically guaranteed and depend on active individual participation.
                    </li>
                    <li>
                      <strong>Technical Requirements:</strong> You are responsible for ensuring that you have a private space, a compatible device 
                      equipped with a functioning camera and microphone, and a stable, high-speed internet connection to conduct your sessions. 
                      Kappiness is not responsible for session disruptions caused by poor internet quality on your end.
                    </li>
                    <li>
                      <strong>Scope of Practice:</strong> Online consultations are not a substitute for in-person psychiatric medical evaluation 
                      in cases of acute, severe psychiatric disorders requiring physical clinical intervention or prescription medication. Our psychologists 
                      do not prescribe medications.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 3. Appointment Booking */}
              <section id="appointment-booking" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Calendar className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 3</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  3. Appointment Booking
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    To schedule a consultation, you must use our embedded scheduling application. You agree to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide current, accurate, and complete contact details (name, phone number, email address).</li>
                    <li>Select a date and time slot that you can commit to attending.</li>
                    <li>Pay the specified consultation fee in advance to secure the appointment. Bookings are only finalized upon 
                      receipt of payment confirmation.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 4. Cancellation Policy */}
              <section id="cancellation-policy" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Clock className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 4</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  4. Cancellation Policy
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We value both our clients' and our psychologists' time. Our scheduling system is optimized to allocate therapy hours effectively. 
                    Therefore, the following cancellation policy applies:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Advance Notice:</strong> You must request a cancellation at least <strong>24 hours</strong> before the scheduled session start time.
                    </li>
                    <li>
                      <strong>Late Cancellations:</strong> If you cancel a session less than 24 hours prior to the appointment, or fail to join the session 
                      within 15 minutes of the start time (no-show), you will be charged the full amount for the session, and no refund will be issued.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 5. Rescheduling Policy */}
              <section id="rescheduling" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <RefreshCw className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 5</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  5. Rescheduling Policy
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    If you need to change your appointment date or time, we require significant advance notice to assign that slot to other clients:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Rescheduling Window:</strong> You may reschedule an appointment up to <strong>24 hours</strong> before your scheduled session.
                    </li>
                    <li>
                      <strong>How to Reschedule:</strong> Rescheduling can be initiated through the link in your confirmation email or by contacting our 
                      support team directly via WhatsApp or email.
                    </li>
                    <li>
                      <strong>Exceptions:</strong> Rescheduling requests made less than 24 hours prior to the session start time will be treated as late cancellations, 
                      and the session fee will be forfeited.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 6. Refund Policy */}
              <section id="refund-policy" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <DollarSign className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 6</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  6. Refund Policy
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Refunds are processed selectively in accordance with the following terms:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Valid Refunds:</strong> If you cancel your session with more than 24 hours of advance notice, you are eligible for a 
                      full refund of the consultation fee, minus any transaction charges applied by our payment gateway.
                    </li>
                    <li>
                      <strong>Therapist Unavailability:</strong> In the rare event that our psychologist is unable to attend the session due to an emergency 
                      and we are unable to offer you an alternative therapist, you will receive a 100% refund.
                    </li>
                    <li>
                      <strong>Processing Time:</strong> Approved refunds will be credited back to your original source of payment within 5 to 7 business days 
                      from the date of cancellation approval.
                    </li>
                    <li>
                      <strong>Completed Sessions:</strong> No refunds are issued for consultations that have already occurred, in whole or in part.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 7. User Responsibilities */}
              <section id="user-responsibilities" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Users className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 7</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  7. User Responsibilities
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    As a user of our platform and a clinical client, you agree to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide truthful, accurate, and up-to-date details regarding your identity, age, and basic mental health history.</li>
                    <li>Treat all psychologists and support staff with respect and professional courtesy. Abusive, harassing, or sexually suggestive language 
                      will result in the immediate termination of the session and a permanent ban from our services without a refund.
                    </li>
                    <li>
                      <strong>No Recording:</strong> You are strictly prohibited from recording, videotaping, capturing audio, or publishing any parts 
                      of your counseling sessions. Recording clinical consultations violates the psychologist's intellectual property, patient confidentiality 
                      standards, and clinical privacy guidelines.
                    </li>
                    <li>
                      <strong>Age Eligibility:</strong> You must be at least 18 years of age to book a consultation independently. If you are under 18, 
                      you must have your parent or legal guardian schedule the appointment on your behalf.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 8. Confidentiality */}
              <section id="confidentiality" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Lock className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 8</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  8. Confidentiality
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    The client-counselor relationship is confidential. Our psychologists are ethically and legally bound to keep details shared 
                    during therapy sessions strictly private.
                  </p>
                  <p>
                    <strong>Limits of Confidentiality:</strong> You acknowledge that confidentiality may be breached under specific circumstances:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Where we determine that you pose an immediate, severe threat of harm to yourself (suicidal behavior) or to others.</li>
                    <li>Where we are legally compelled to release records or information by a court order or legal mandate.</li>
                    <li>In cases involving the abuse, neglect, or exploitation of a child, elderly person, or vulnerable adult.</li>
                  </ul>
                </div>
              </section>

              {/* 9. Emergency Disclaimer */}
              <section id="emergency-disclaimer" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <AlertTriangle className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 9</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4 text-clay-600">
                  9. Emergency Disclaimer
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  
                  {/* Critical Emergency Banner */}
                  <div className="bg-clay-50/40 border border-clay-200/80 rounded-2xl p-6 my-6 shadow-[var(--shadow-card-rest)]">
                    <h4 className="font-display font-medium text-clay-700 text-lg mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-6 w-6 text-clay-600" />
                      <span>KAPPINESS IS NOT A CRISIS HOTLINE</span>
                    </h4>
                    <p className="text-sm text-ink-800 leading-relaxed font-sans mb-3 font-medium">
                      If you are experiencing a psychiatric emergency, severe panic attacks, thoughts of suicide, self-harm, 
                      or violence, please do not wait for an online appointment. 
                    </p>
                    <p className="text-xs text-ink-700 leading-relaxed font-sans">
                      Our platform is for scheduled consultations and does not provide immediate, emergency crisis intervention. 
                      Please immediately contact local emergency services in India by dialing <strong>112</strong> or <strong>100</strong>, 
                      or call a dedicated helpline such as <strong>KIRAN (1800-599-0019)</strong> or <strong>AASRA (91-9820466726)</strong>.
                    </p>
                  </div>

                  <p>
                    By accepting these terms, you understand that our website, scheduling application, and support lines are not configured 
                    for immediate medical or psychological emergencies.
                  </p>
                </div>
              </section>

              {/* 10. Intellectual Property */}
              <section id="intellectual-property" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Shield className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 10</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  10. Intellectual Property
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    The Website, including its structural layout, designs, text content, logos, illustrations, custom icons, graphics, and code 
                    is the exclusive intellectual property of Kappiness. 
                  </p>
                  <p>
                    You are granted a limited, personal, non-transferable, and revocable license to access the Website for informational 
                    purposes and booking scheduling. You may not copy, scrape, distribute, reproduce, modify, republish, or commercialize 
                    any content from our Website without our express, prior written consent.
                  </p>
                </div>
              </section>

              {/* 11. Website Usage */}
              <section id="website-usage" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Globe className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 11</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  11. Website Usage
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    You agree to use our Website only for lawful purposes. You are strictly prohibited from:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Using our forms or calendars to send spam, unsolicited promotional material, or malicious scripts.</li>
                    <li>Attempting to breach, bypass, or compromise the website's security controls, SSL encryption, or user databases.</li>
                    <li>Using automated crawlers, scrapers, or bots to harvest data or bookings from our systems.</li>
                    <li>Impersonating any other individual, clinic, or business entity when communicating or booking sessions on our platform.</li>
                  </ul>
                </div>
              </section>

              {/* 12. Limitation of Liability */}
              <section id="limitation-of-liability" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Scale className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 12</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  12. Limitation of Liability
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Kappiness, its founders, clinical psychologists, employees, and developers shall not be liable for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Any direct, indirect, incidental, special, or consequential damages resulting from your use of or inability to use 
                      our Website or consultation services.
                    </li>
                    <li>Any technical issues, server crashes, power failures, or video communication interruptions that are beyond our reasonable control.</li>
                    <li>Decisions made or actions taken by you during or after your counseling sessions. You take full responsibility for your personal progress, 
                      clinical outcomes, and choice to implement recommendations shared by our therapists.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 13. Governing Law */}
              <section id="governing-law" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <FileText className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 13</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  13. Governing Law (India)
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    These Terms & Conditions, and any disputes, differences, or legal proceedings arising out of or related to our platform, 
                    shall be governed by and construed in accordance with the <strong>laws of India</strong>.
                  </p>
                  <p>
                    You agree that any legal action, suit, or proceeding arising under or in connection with these terms shall be subject 
                    to the exclusive jurisdiction of the competent courts of <strong>Kochi, Kerala, India</strong>.
                  </p>
                </div>
              </section>

              {/* 14. Contact Information */}
              <section id="contact-information" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Mail className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 14</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  14. Contact Information
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    If you need clarification regarding these Terms & Conditions, have inquiries regarding bookings, or require billing 
                    assistance, please contact our support desk:
                  </p>
                  
                  {/* Contact Grid Card */}
                  <div className="rounded-2xl border border-cream-sunken bg-cream-raised p-6 shadow-sm space-y-4">
                    <div>
                      <p className="text-ink-900 font-medium">{company.name} Support</p>
                      <p className="text-sm">
                        Email:{" "}
                        <a href={`mailto:${contact.email}`} className="text-sage-700 hover:text-clay-600 underline">
                          {contact.email}
                        </a>
                      </p>
                      <p className="text-sm font-sans">Phone: {contact.phoneDisplay}</p>
                      <p className="text-sm font-sans">Hours: {contact.hours}</p>
                    </div>
                  </div>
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
