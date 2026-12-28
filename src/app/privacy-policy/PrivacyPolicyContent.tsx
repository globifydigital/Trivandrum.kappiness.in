"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Shield, 
  Lock, 
  Eye, 
  Calendar, 
  Activity, 
  Cookie, 
  Globe, 
  BarChart, 
  CheckCircle, 
  Video, 
  Mail, 
  MessageSquare, 
  FileText, 
  UserCheck, 
  AlertTriangle, 
  Edit3, 
  Info
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { company, contact } from "@/config/site";

// Table of Contents sections
const SECTIONS = [
  { id: "introduction", label: "1. Introduction", icon: Info },
  { id: "information-we-collect", label: "2. Information We Collect", icon: Eye },
  { id: "how-we-use-information", label: "3. How We Use Your Information", icon: CheckCircle },
  { id: "appointment-information", label: "4. Appointment Information", icon: Calendar },
  { id: "medical-psychological-information", label: "5. Medical & Psychological Info", icon: Activity },
  { id: "cookies-analytics", label: "6. Cookies & Analytics", icon: Cookie },
  { id: "third-party-services", label: "7. Third-Party Services", icon: Globe },
  { id: "google-analytics", label: "8. Google Analytics", icon: BarChart },
  { id: "google-ads", label: "9. Google Ads Policies", icon: Shield },
  { id: "microsoft-clarity", label: "10. Microsoft Clarity", icon: Video },
  { id: "leadconnector-booking", label: "11. LeadConnector Booking", icon: FileText },
  { id: "whatsapp-communication", label: "12. WhatsApp Communication", icon: MessageSquare },
  { id: "data-security", label: "13. Data Security", icon: Lock },
  { id: "user-rights", label: "14. Your Rights (GDPR & DPDPA)", icon: UserCheck },
  { id: "childrens-privacy", label: "15. Children's Privacy", icon: AlertTriangle },
  { id: "contact-information", label: "16. Contact Info & Grievance", icon: Mail },
  { id: "policy-updates", label: "17. Policy Updates", icon: Edit3 },
];

export function PrivacyPolicyContent() {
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
              CONFIDENTIALITY & SECURITY
            </span>
            <h1 className="font-display font-medium text-ink-900 text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em] leading-[1.1] mb-6">
              Privacy <span className="italic text-clay-500">Policy</span>
            </h1>
            <p className="font-sans font-normal text-ink-800 text-lg sm:text-xl leading-[1.6] max-w-[62ch] mb-4">
              Your trust is our foundation. We are committed to protecting your personal data, 
              ensuring the highest standards of clinical confidentiality, and complying with all applicable global 
              and regional data protection standards.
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
                  <Shield className="h-5 w-5 text-sage-500" strokeWidth={1.5} />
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

            {/* Main Policy Content */}
            <div className="lg:col-span-8 flex flex-col space-y-16">
              
              {/* 1. Introduction */}
              <section id="introduction" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Info className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 1</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  1. Introduction
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Welcome to the <strong>Kappiness Online Consultation</strong> website (accessible at{" "}
                    <a href="https://onlineconsultation.kappiness.in" className="text-sage-600 hover:text-clay-600 font-medium underline">
                      onlineconsultation.kappiness.in
                    </a>
                    ). This website is owned and operated by Kappiness, providing professional psychological counseling 
                    and online consultations to clients globally and across India, including our regional base in Kerala.
                  </p>
                  <p>
                    We appreciate the sensitivity and deeply personal nature of seeking mental health support. This Privacy Policy 
                    is designed to clearly explain how we collect, store, utilize, and protect your information when you visit our 
                    website, request informational resources, book sessions, or communicate with us. 
                  </p>
                  <p>
                    By accessing or using our website and services, you consent to the information collection and use practices 
                    described in this policy. If you do not agree with any terms of this policy, please do not use our services.
                  </p>
                </div>
              </section>

              {/* 2. Information We Collect */}
              <section id="information-we-collect" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Eye className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 2</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  2. Information We Collect
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We collect two main categories of information from users: Personal Information (which you actively provide) 
                    and Non-Personal/Technical Information (which is collected automatically).
                  </p>
                  <h3 className="font-display font-medium text-ink-900 text-xl mt-6 mb-2">
                    A. Information You Provide to Us
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Contact Details:</strong> Your name, phone number, email address, age, gender, and preferred language (such as English or Malayalam) 
                      when you book an appointment, submit a contact form, or initiate direct communication.
                    </li>
                    <li>
                      <strong>Billing and Invoicing Information:</strong> Transactional billing details, payment confirmations, and related invoices. 
                      Please note that we do not store sensitive payment card details directly; all payments are processed through secure 
                      third-party payment gateways.
                    </li>
                    <li>
                      <strong>Communication Data:</strong> Any text messages, notes, questions, or comments you share with us through email, 
                      contact forms, or WhatsApp.
                    </li>
                  </ul>
                  
                  <h3 className="font-display font-medium text-ink-900 text-xl mt-6 mb-2">
                    B. Information Collected Automatically
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Technical Log Data:</strong> Internet Protocol (IP) address, browser type and version, device type, screen resolution, 
                      time zone settings, geographic location, and operating system.
                    </li>
                    <li>
                      <strong>Usage and Navigation Data:</strong> Pages visited, duration of visit, click pathways, search queries within the site, 
                      referring URL (the link that led you to our website), and navigation flows.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 3. How We Use Your Information */}
              <section id="how-we-use-information" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <CheckCircle className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 3</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  3. How We Use Your Information
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We process your information based on legal grounds, including your explicit consent, the fulfillment of a service agreement, 
                    compliance with legal obligations, and our legitimate interest in providing high-quality care. Specifically, we use your data:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>To schedule, confirm, modify, and facilitate your online psychological counseling sessions.</li>
                    <li>To verify your identity and match you with the most suitable licensed psychologist.</li>
                    <li>To send transaction receipts, reminders, secure consultation video links (e.g., Google Meet/Zoom), and logistical updates.</li>
                    <li>To monitor and analyze the technical performance, usability, and visitor behavior of our landing pages to improve user experience.</li>
                    <li>To measure the effectiveness of our marketing campaigns (such as Google Ads conversions) without compromising your clinical confidentiality.</li>
                    <li>To comply with regulatory guidelines, ethical codes, and statutory directives issued by judicial and health authorities.</li>
                  </ul>
                </div>
              </section>

              {/* 4. Appointment Information */}
              <section id="appointment-information" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Calendar className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 4</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  4. Appointment Information
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    When you schedule an appointment with Kappiness, the specific details of your booking (date, time, selected therapist, 
                    and primary reason for consultation) are processed under strict access controls. 
                  </p>
                  <p>
                    This transactional appointment data is processed exclusively to coordinate your care. It is stored securely in our 
                    booking database and is only accessible by the scheduling coordination team and the specific clinical professional 
                    assigned to your consultation. It is never utilized for public tracking or generic promotional advertising.
                  </p>
                </div>
              </section>

              {/* 5. Medical & Psychological Information */}
              <section id="medical-psychological-information" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Activity className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 5</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  5. Medical & Psychological Information
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    The privacy of your clinical care is our highest ethical priority. We maintain strict segregation between our public-facing 
                    landing pages and your confidential counseling records.
                  </p>
                  
                  {/* Confidentiality Callout Box */}
                  <div className="bg-sage-50/40 border border-sage-200/80 rounded-2xl p-6 my-6 shadow-[var(--shadow-card-rest)]">
                    <h4 className="font-display font-medium text-sage-800 text-lg mb-2 flex items-center gap-2">
                      <Lock className="h-5 w-5 text-sage-600 animate-pulse" />
                      <span>Confidentiality Guarantee</span>
                    </h4>
                    <p className="text-sm text-ink-700 leading-relaxed font-sans">
                      Our psychologists adhere strictly to the professional ethical guidelines set by the Rehabilitation Council of India (RCI), 
                      the Mental Healthcare Act, 2017, and global psychological clinical ethics. Your therapeutic records and notes are kept 
                      entirely confidential and stored in an isolated, encrypted system.
                    </p>
                  </div>

                  <ul className="list-disc pl-6 space-y-3">
                    <li>
                      <strong>Separate Databases:</strong> Clinical details, session histories, assessment answers, and the psychologist’s internal 
                      session notes are kept on a secure, HIPAA-compliant patient management system. This system is entirely isolated from our public website 
                      databases, web analytic engines, and ad trackers.
                    </li>
                    <li>
                      <strong>No Commercialization:</strong> We do not share, sell, rent, or lease your clinical information, diagnoses, or mental health status 
                      with any advertising networks, third-party marketing brokers, or external entities.
                    </li>
                    <li>
                      <strong>Legal Limits of Confidentiality:</strong> In alignment with standard clinical practices, our duty of confidentiality is 
                      subject to specific legal limitations. We may disclose clinical information to appropriate individuals or agencies only if:
                      <ul className="list-circle pl-6 mt-2 space-y-1">
                        <li>We have reason to believe there is a clear, imminent risk of harm to yourself or to another identifiable individual.</li>
                        <li>We are compelled to do so by a valid legal order, court summons, or official mandate in accordance with Indian Law.</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 6. Cookies & Analytics */}
              <section id="cookies-analytics" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Cookie className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 6</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  6. Cookies & Analytics
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We use cookies (small text files placed on your device) to collect data and make our website function more effectively. 
                  </p>
                  <p>
                    <strong>Types of Cookies We Use:</strong>
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Essential Cookies:</strong> Required to enable core site functionalities, such as securing forms and loading calendars.</li>
                    <li><strong>Functional Cookies:</strong> Remember preferences you select (e.g., preferred language or location).</li>
                    <li><strong>Performance & Analytics Cookies:</strong> Monitor traffic distribution, load times, and usage trends to ensure site stability and optimize performance.</li>
                  </ul>
                  <p>
                    You have the right to control how cookies are stored on your device. You can adjust your browser settings to reject cookies or prompt 
                    you before accepting them. Disabling certain cookies, however, may cause parts of the booking interface or website features to function incorrectly.
                  </p>
                </div>
              </section>

              {/* 7. Third-Party Services */}
              <section id="third-party-services" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Globe className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 7</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  7. Third-Party Services
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    To run our online consultation platform efficiently, we utilize select third-party service providers. These third parties 
                    act as data processors and are bound by strict agreements to use your personal information only as directed by us, keeping 
                    your data secure and confidential. 
                  </p>
                  <p>
                    We share only the minimum amount of data required for them to perform their services. In the sections below, we explicitly detail 
                    our integrations with Google, Microsoft, LeadConnector, and WhatsApp.
                  </p>
                  <p>
                    We also use Resend, an email delivery service, to send the details you submit through our booking and contact forms 
                    to our team by email.
                  </p>
                </div>
              </section>

              {/* 8. Google Analytics */}
              <section id="google-analytics" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <BarChart className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 8</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  8. Google Analytics
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Our website implements <strong>Google Analytics</strong> (specifically GA4) to compile aggregated, anonymous data regarding 
                    website traffic and user engagement. 
                  </p>
                  <p>
                    Google Analytics collects details such as which landing pages you visit, how long you remain on the site, your general geographic 
                    location, and device type. The data collected is processed in a manner that protects individual identities. 
                  </p>
                  <p>
                    To prevent Google Analytics from processing your data, you can install the official Google Analytics Opt-out Browser Add-on, 
                    available at{" "}
                    <a 
                      href="https://tools.google.com/dlpage/gaoptout" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sage-600 hover:text-clay-600 font-medium underline"
                    >
                      tools.google.com/dlpage/gaoptout
                    </a>.
                  </p>
                </div>
              </section>

              {/* 9. Google Ads */}
              <section id="google-ads" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Shield className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 9</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  9. Google Ads Policies & Compliance
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We advertise our psychological consultation services via Google Ads. To measure the performance of our advertisements, we use 
                    Google Ads conversion tracking tags. These tags let us know when a user clicks our advertisement and completes a booking 
                    on our website.
                  </p>
                  
                  {/* Google Ads Compliance Box */}
                  <div className="bg-clay-50/40 border border-clay-200/80 rounded-2xl p-6 my-6 shadow-[var(--shadow-card-rest)]">
                    <h4 className="font-display font-medium text-clay-700 text-lg mb-2 flex items-center gap-2">
                      <Shield className="h-5 w-5 text-clay-600" />
                      <span>Google Ads Health Policy Compliance</span>
                    </h4>
                    <p className="text-sm text-ink-700 leading-relaxed font-sans">
                      We strictly comply with the <strong>Google Ads Personalized Advertising Policy</strong> regarding Health in Personalized 
                      Advertising. We <strong>do not</strong> use remarketing lists, interest-based tracking, or demographic targeting to deliver 
                      personalized advertisements to users based on their mental health status, counseling history, or clinical conditions. 
                      You will never be retargeted with ads because you visited our mental health resources.
                    </p>
                  </div>

                  <p>
                    If you wish to control or block Google Ads tracking, you can configure your preferences via the Google Ad Settings page 
                    or clear cookies from your browser.
                  </p>
                </div>
              </section>

              {/* 10. Microsoft Clarity */}
              <section id="microsoft-clarity" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Video className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 10</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  10. Microsoft Clarity
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We partner with <strong>Microsoft Clarity</strong> to analyze website usability through behavioral metrics, heatmaps, and session recordings. 
                    This helps us understand how visitors scroll, click, and navigate our informational landing pages.
                  </p>
                  
                  {/* Microsoft Clarity Privacy Box */}
                  <div className="bg-sage-50/40 border border-sage-200/80 rounded-2xl p-6 my-6 shadow-[var(--shadow-card-rest)]">
                    <h4 className="font-display font-medium text-sage-800 text-lg mb-2 flex items-center gap-2">
                      <Video className="h-5 w-5 text-sage-600" />
                      <span>Therapy Session Privacy Note</span>
                    </h4>
                    <p className="text-sm text-ink-700 leading-relaxed font-sans">
                      Microsoft Clarity only monitors clicks and movements on the public-facing landing and scheduling pages. 
                      It is <strong>never</strong> present on, nor does it have access to, the separate and secure video consultation platforms 
                      where online clinical consultations are conducted. Your therapy sessions are fully private, encrypted, and are 
                      <strong> never recorded</strong> or transmitted.
                    </p>
                  </div>

                  <p>
                    By using this website, you agree that Microsoft can collect and use this analytical data in accordance with their privacy 
                    standards. For details, please review the Microsoft Privacy Statement at{" "}
                    <a 
                      href="https://privacy.microsoft.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sage-600 hover:text-clay-600 font-medium underline"
                    >
                      privacy.microsoft.com
                    </a>.
                  </p>
                </div>
              </section>

              {/* 11. LeadConnector Booking */}
              <section id="leadconnector-booking" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <FileText className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 11</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  11. LeadConnector Booking Integration
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Our appointment scheduling system is powered by an embedded calendar widget from <strong>LeadConnector</strong>. 
                    When you book an appointment, the inputs you enter in the booking form (including your name, email, phone number, 
                    and preferred therapist) are securely transmitted directly to LeadConnector's platforms.
                  </p>
                  <p>
                    LeadConnector processes this data solely to log your scheduling request and sync the calendar details with our back-end 
                    coordination system. LeadConnector handles and secures this data in compliance with strict privacy agreements, ensuring 
                    that your booking details are kept confidential.
                  </p>
                </div>
              </section>

              {/* 12. WhatsApp Communication */}
              <section id="whatsapp-communication" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <MessageSquare className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 12</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  12. WhatsApp Communication
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    To facilitate rapid, reliable, and convenient booking assistance, we utilize WhatsApp.
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Purpose:</strong> When you initiate a chat or provide your mobile number, you authorize us to send transactional updates, 
                      appointment reminders, session links (e.g., Google Meet links), and customer support messages to your WhatsApp account.
                    </li>
                    <li>
                      <strong>Opt-out Right:</strong> You have the absolute right to opt out of WhatsApp communications at any time. To opt out, 
                      simply reply with "STOP" or message us asking to disable WhatsApp updates. We will immediately update our systems and redirect 
                      communications to email or phone calls.
                    </li>
                    <li>
                      <strong>Third-Party Processing:</strong> WhatsApp messages are transmitted over Meta’s infrastructure and are subject to 
                      WhatsApp's privacy terms. Please avoid sharing sensitive clinical histories directly over chat channels; keep those for 
                      your secure sessions.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 13. Data Security */}
              <section id="data-security" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Lock className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 13</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  13. Data Security
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We have implemented a comprehensive set of technical and organizational security measures to protect your information 
                    from accidental loss, misuse, alteration, or unauthorized access:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Data Encryption:</strong> All data transmitted between your browser and our website servers is encrypted in transit 
                      using Secure Sockets Layer (SSL) and Transport Layer Security (TLS).
                    </li>
                    <li>
                      <strong>Access Limits:</strong> Access to personal identification and booking information is restricted to authorized employees, 
                      clinicians, and trusted vendors who strictly require access to perform scheduling, support, and consulting duties.
                    </li>
                    <li>
                      <strong>Indian IT Act Compliance:</strong> Our security architecture aligns with reasonable security standards as outlined in 
                      Section 43A of the Indian Information Technology Act, 2000, and the IT Rules, 2011.
                    </li>
                  </ul>
                  <p>
                    Please note that while we employ industry-standard protocols, no internet-based transmission system or storage platform can 
                    be guaranteed to be 100% secure. In the event of a security breach affecting your personal data, we will notify you in compliance 
                    with statutory requirements.
                  </p>
                </div>
              </section>

              {/* 14. User Rights */}
              <section id="user-rights" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <UserCheck className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 14</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  14. User Rights
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We acknowledge and support your right to control how your personal data is collected and processed. Depending on your location, 
                    you hold rights under key data protection regulations:
                  </p>
                  
                  <h3 className="font-display font-medium text-ink-900 text-xl mt-6 mb-2">
                    A. Rights Under the Indian Digital Personal Data Protection Act (DPDPA), 2023
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Right to Information:</strong> Access a summary of personal data we hold about you and the processing activities performed.</li>
                    <li><strong>Right to Correction & Erasure:</strong> Ask us to correct, update, or erase personal data that is incomplete or inaccurate.</li>
                    <li><strong>Right to Grievance Redressal:</strong> Register grievances with our Grievance Officer or the Data Protection Board of India.</li>
                    <li><strong>Right to Withdraw Consent:</strong> Withdraw your consent at any time, after which we will stop processing your data, subject to legal limits.</li>
                  </ul>

                  <h3 className="font-display font-medium text-ink-900 text-xl mt-6 mb-2">
                    B. Rights Under the General Data Protection Regulation (GDPR)
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Right of Access:</strong> Obtain confirmation of processing and a copy of your personal data.</li>
                    <li><strong>Right to Rectification:</strong> Request correction of inaccurate personal information.</li>
                    <li><strong>Right to Erasure (Right to be Forgotten):</strong> Request deletion of your personal data under certain conditions.</li>
                    <li><strong>Right to Data Portability:</strong> Obtain your data in a structured, machine-readable format to transmit it to another service.</li>
                    <li><strong>Right to Object & Restrict Processing:</strong> Limit or object to how we process your information based on legitimate interests.</li>
                  </ul>
                  <p>
                    To exercise any of these rights, please contact our team via email at{" "}
                    <a href={`mailto:${contact.email}`} className="text-sage-600 hover:text-clay-600 font-medium underline">
                      {contact.email}
                    </a>.
                  </p>
                </div>
              </section>

              {/* 15. Children's Privacy */}
              <section id="childrens-privacy" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <AlertTriangle className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 15</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  15. Children's Privacy
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    Our services are not designed for or targeted directly at individuals under the age of 18 ("Minors"). We do not knowingly 
                    collect or process personal data from minors without verified parental or legal guardian consent. 
                  </p>
                  <p>
                    If a parent, guardian, or legal representative requests a counseling session for a minor, we require explicit written consent 
                    and verification of identity before scheduling any sessions. If we discover that a minor has provided us with personal information 
                    without verified parental consent, we will delete that data from our databases immediately.
                  </p>
                </div>
              </section>

              {/* 16. Contact Information */}
              <section id="contact-information" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Mail className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 16</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  16. Contact Information & Grievance Redressal
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    If you have questions about this Privacy Policy, wish to exercise your data rights, or want to register a privacy complaint, 
                    please contact us using the information below:
                  </p>
                  
                  {/* Contact Info Card */}
                  <div className="rounded-2xl border border-cream-sunken bg-cream-raised p-6 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-500 block mb-1">
                          General Queries
                        </span>
                        <p className="text-ink-900 font-medium">Kappiness Support Team</p>
                        <p className="text-sm">
                          Email:{" "}
                          <a href={`mailto:${contact.email}`} className="text-sage-700 hover:text-clay-600 underline">
                            {contact.email}
                          </a>
                        </p>
                        <p className="text-sm font-sans">Phone: {contact.phoneDisplay}</p>
                      </div>
                      <div>
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-500 block mb-1">
                          Grievance Redressal Officer
                        </span>
                        <p className="text-ink-900 font-medium">Grievance Officer, Kappiness</p>
                        <p className="text-sm">
                          Email:{" "}
                          <a href={`mailto:${contact.email}?subject=Grievance`} className="text-sage-700 hover:text-clay-600 underline">
                            {contact.email}
                          </a>
                        </p>
                        <p className="text-sm leading-relaxed font-sans">Address: {company.address}</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-ink-500">
                    We will review and respond to all requests or grievances within 30 days of receipt, in accordance with applicable laws.
                  </p>
                </div>
              </section>

              {/* 17. Policy Updates */}
              <section id="policy-updates" className="scroll-mt-8">
                <div className="flex items-center gap-3 text-sage-700 mb-3 font-semibold text-sm uppercase tracking-wider">
                  <Edit3 className="h-5 w-5" strokeWidth={1.5} />
                  <span>Section 17</span>
                </div>
                <h2 className="font-display font-medium text-ink-900 text-2xl sm:text-3xl mb-4">
                  17. Policy Updates
                </h2>
                <div className="space-y-4 text-base sm:text-lg leading-[1.65]">
                  <p>
                    We may update this Privacy Policy from time to time to reflect changes in regulatory standards, legal requirements, 
                    our clinical procedures, or website features.
                  </p>
                  <p>
                    When updates are published, we will modify the "Last updated" date at the top of this page. If we make material changes 
                    to the way we handle your personal data, we will post a prominent notification on our website home page or send you 
                    a direct notice via email. We encourage you to check this page periodically to remain informed about how we protect your information.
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
