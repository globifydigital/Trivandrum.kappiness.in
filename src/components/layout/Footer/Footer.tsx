"use client";

import { ShieldCheck, Users, Star, Heart } from "lucide-react";
import Link from "next/link";
import { company, contact } from "@/config/site";
import { track } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="w-full bg-[#fdfaf5] border-t border-cream-sunken">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12 py-8">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-8">
          
          {/* Left Block */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="h-10 w-10 rounded-full border border-sage-200 flex items-center justify-center bg-sage-50/50">
              <ShieldCheck className="h-5 w-5 text-sage-600" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-sage-800 leading-tight mb-0.5">Your trust. <br/>Our commitment.</span>
              <span className="text-[11px] text-ink-500 leading-tight">100% Confidential. Always.</span>
            </div>
          </div>

          {/* Middle Stats */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 lg:gap-x-12 gap-y-6">
            <div className="flex items-center gap-3">
              <Users className="h-6 w-6 text-clay-600" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">100,000+</span>
                <span className="text-[11px] text-ink-500 leading-tight">Sessions Completed</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Star className="h-6 w-6 text-sage-600" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">4.9/5</span>
                <span className="text-[11px] text-ink-500 leading-tight">Google Rating</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Heart className="h-6 w-6 text-clay-600" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">20,000+</span>
                <span className="text-[11px] text-ink-500 leading-tight">Happy Clients</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-sage-600" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">10+ Years</span>
                <span className="text-[11px] text-ink-500 leading-tight">Of Trusted Care</span>
              </div>
            </div>
          </div>

          {/* Right Signature */}
          <div className="flex items-center gap-2 shrink-0">
            <p className="font-serif italic text-clay-600 text-[18px] leading-tight text-center xl:text-left">
              Thank you for letting <br/>us be a part of <br/>your healing.
            </p>
            <Heart className="h-5 w-5 text-clay-600 ml-1" strokeWidth={1.5} />
          </div>

        </div>

        {/* Company & Trust Details Row */}
        <div className="mt-10 pt-8 border-t border-cream-sunken/60 grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs text-ink-500">
          <div className="lg:col-span-7 space-y-2">
            <h5 className="font-display font-semibold text-ink-900 text-[15px] leading-tight">
              {company.name}
            </h5>
            <p className="leading-relaxed text-[12px] text-ink-700 max-w-[68ch]">
              {company.address}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end justify-center gap-1.5 text-[12px] text-ink-700">
            <p>
              Phone:{" "}
              <a
                href={`tel:${contact.phone}`}
                onClick={() =>
                  track("phone_click", {
                    cta_id: "footer_call_now",
                    location: "footer",
                    cta_label: "Footer Phone",
                    cta_type: "phone",
                    destination: `tel:${contact.phone}`,
                    phone_number: contact.phone,
                  })
                }
                className="font-semibold text-ink-900 hover:text-sage-700 transition-colors"
              >
                {contact.phoneDisplay}
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${contact.email}`}
                onClick={() =>
                  track("email_click", {
                    cta_id: "footer_email",
                    location: "footer",
                    cta_label: "Footer Email",
                    cta_type: "external",
                    destination: `mailto:${contact.email}`,
                  })
                }
                className="font-semibold text-ink-900 hover:text-sage-700 transition-colors break-all"
              >
                {contact.email}
              </a>
            </p>
            <p className="text-[11px] text-sage-700 font-medium">
              Registered Mental Health Center · Rehabilitation Council of India Guidelines Compliant
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-6 pt-6 border-t border-cream-sunken/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[11px] font-semibold text-sage-800 uppercase tracking-wider">
              Legal:
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link href="/privacy-policy" className="text-[11px] text-ink-500 hover:text-sage-700 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-[11px] text-cream-sunken/60 select-none">•</span>
              <Link href="/terms" className="text-[11px] text-ink-500 hover:text-sage-700 transition-colors">
                Terms & Conditions
              </Link>
              <span className="text-[11px] text-cream-sunken/60 select-none">•</span>
              <Link href="/disclaimer" className="text-[11px] text-ink-500 hover:text-sage-700 transition-colors">
                Disclaimer
              </Link>
              <span className="text-[11px] text-cream-sunken/60 select-none">•</span>
              <Link href="/contact" className="text-[11px] text-ink-500 hover:text-sage-700 transition-colors">
                Contact
              </Link>
            </div>
          </div>
          <p className="text-[10px] text-ink-500">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
