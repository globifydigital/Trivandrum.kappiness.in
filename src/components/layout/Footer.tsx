"use client";

import { ShieldCheck, Users, Star, Heart } from "lucide-react";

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
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">5000+</span>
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
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">2000+</span>
                <span className="text-[11px] text-ink-500 leading-tight">Happy Clients</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-sage-600" strokeWidth={1.5} />
              <div className="flex flex-col">
                <span className="text-[16px] font-display font-medium text-ink-900 leading-tight">4+ Years</span>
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
      </div>
    </footer>
  );
}
