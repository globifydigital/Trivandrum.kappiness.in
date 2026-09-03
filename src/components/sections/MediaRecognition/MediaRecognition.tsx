"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Leaf, ChevronLeft, ChevronRight, X, ArrowRight, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { CTAButton } from "@/components/shared/CTAButton";
import { contact } from "@/config/site";
import WhatsAppMark from "@/components/icons/custom/WhatsAppMark";
import { track } from "@/lib/analytics";

interface VideoCard {
  id: string;
  title: string;
  source: string;
  youtubeId: string;
  duration: string;
  logoBg: string;
  logoLetter: string;
}

const videos: VideoCard[] = [
  {
    id: "v1",
    title: "Mathrubhumi News",
    source: "Mathrubhumi News",
    youtubeId: "hogb2MfJWOI",
    duration: "8:45",
    logoBg: "bg-[#0154a0]",
    logoLetter: "M",
  },
  {
    id: "v2",
    title: "Asianet News",
    source: "Asianet News",
    youtubeId: "UqvOo7BI-x0",
    duration: "6:20",
    logoBg: "bg-[#e31e24]",
    logoLetter: "A",
  },
  {
    id: "v3",
    title: "Amrita TV",
    source: "Amrita TV",
    youtubeId: "wvvoDeATrVQ",
    duration: "12:15",
    logoBg: "bg-[#ff9933]",
    logoLetter: "A",
  },
  {
    id: "v4",
    title: "Manorama News",
    source: "Manorama News",
    youtubeId: "Kb4auJbkYBk",
    duration: "5:30",
    logoBg: "bg-[#ed1c24]",
    logoLetter: "M",
  },
];

const clippings = [
  {
    src: "/images/media/clipping-1.jpg",
    alt: "The Hindu - A safe space to share, heal and just be",
    title: "A safe space to share, heal and just be",
  },
  {
    src: "/images/media/clipping-2.jpg",
    alt: "The Hindu - Where conversations create change",
    title: "Where conversations create change",
  },
  {
    src: "/images/media/clipping-3.jpg",
    alt: "The Hindu - Founders Feature",
    title: "Kappiness Founders Feature",
  },
];

export function MediaRecognition() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activeClippingIndex, setActiveClippingIndex] = useState(0);
  const [activeClippingLightbox, setActiveClippingLightbox] = useState<string | null>(null);
  
  const [activeVideoMobileIndex, setActiveVideoMobileIndex] = useState(0);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isClippingPaused, setIsClippingPaused] = useState(false);

  useEffect(() => {
    if (isVideoPaused) return;
    const timer = setInterval(() => {
      setActiveVideoMobileIndex((prev) => (prev + 1) % videos.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isVideoPaused]);

  useEffect(() => {
    if (isClippingPaused) return;
    const timer = setInterval(() => {
      setActiveClippingIndex((prev) => (prev + 1) % clippings.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isClippingPaused]);

  const nextClipping = () => {
    setActiveClippingIndex((prev) => (prev + 1) % clippings.length);
  };

  const prevClipping = () => {
    setActiveClippingIndex((prev) => (prev - 1 + clippings.length) % clippings.length);
  };

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-cream-base relative overflow-hidden" id="media-recognition">
      
      {/* Decorative leaf shapes matching design system */}
      <div className="absolute top-10 left-4 opacity-5 pointer-events-none select-none">
        <Leaf className="h-48 w-48 text-clay-900 rotate-12" />
      </div>
      <div className="absolute bottom-10 right-4 opacity-5 pointer-events-none select-none">
        <Leaf className="h-64 w-64 text-clay-900 -rotate-45" />
      </div>

      <div className="mx-auto max-w-[1280px]">
        {/* Section Title */}
        <SectionHeading
          variant="centered"
          label="Featured Across Trusted Media"
          labelVariant="chip"
          labelIcon={<Leaf className="fill-current text-sage-600" />}
          headline={
            <>
              Our Story in the <span className="text-clay-600 italic">Spotlight</span>
            </>
          }
          subheading="See how Kappiness is creating meaningful conversations around mental wellbeing across Kerala's leading media platforms."
        />

        {/* Row 1: Four Media/Video Cards */}
        <div className="relative mt-12 lg:mt-16">
          {/* Mobile Auto-looping Carousel (hidden on md and above) */}
          <div 
            className="relative w-full overflow-hidden md:hidden"
            onMouseEnter={() => setIsVideoPaused(true)}
            onMouseLeave={() => setIsVideoPaused(false)}
          >
            <div 
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ transform: `translateX(-${activeVideoMobileIndex * 100}%)` }}
            >
              {videos.map((video) => (
                <div 
                  key={video.id}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div 
                    onClick={() => setActiveVideoId(video.youtubeId)}
                    className="group relative cursor-pointer rounded-[24px] overflow-hidden bg-white border border-ink-100 shadow-sm"
                  >
                    {/* 16:9 Aspect Video Image */}
                    <div className="relative aspect-video w-full bg-ink-900">
                      <Image
                        src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                        alt={`${video.title} Video Thumbnail`}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                        loading="lazy"
                      />
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-300 group-hover:bg-black/20">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e31e24] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-6 w-6 fill-white ml-0.5" />
                        </div>
                      </div>

                      {/* Logo overlay at top-left */}
                      <div className="absolute top-3 left-3 flex items-center gap-2 px-2 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10">
                        <div className={`flex h-6 w-6 items-center justify-center rounded-md ${video.logoBg} text-white font-bold text-[11px]`}>
                          {video.logoLetter}
                        </div>
                        <span className="text-[11px] font-semibold text-white tracking-wide">
                          {video.source}
                        </span>
                      </div>

                      {/* Duration at bottom-right */}
                      <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 text-[10px] font-medium text-white tracking-wide">
                        {video.duration}
                      </div>
                    </div>

                    {/* Card Title Details */}
                    <div className="p-4 border-t border-ink-50">
                      <h4 className="font-sans text-[15px] font-medium text-ink-900 line-clamp-1 group-hover:text-clay-600 transition-colors">
                        {video.title}
                      </h4>
                      <p className="text-[12px] text-ink-500 mt-1 flex items-center gap-1.5">
                        <Play className="h-3 w-3" /> Watch Video Interview
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots for mobile */}
            <div className="flex justify-center gap-1.5 mt-4">
              {videos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveVideoMobileIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeVideoMobileIndex ? "w-6 bg-clay-500" : "w-1.5 bg-ink-200"
                  }`}
                  aria-label={`Go to video ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Desktop/Tablet Grid View (hidden on mobile) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video) => (
              <div 
                key={video.id}
                onClick={() => setActiveVideoId(video.youtubeId)}
                className="group relative cursor-pointer rounded-[24px] overflow-hidden bg-white border border-ink-100 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-md"
              >
                {/* 16:9 Aspect Video Image */}
                <div className="relative aspect-video w-full bg-ink-900">
                  <Image
                    src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                    alt={`${video.title} Video Thumbnail`}
                    fill
                    sizes="280px"
                    className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                    loading="lazy"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-300 group-hover:bg-black/20">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e31e24] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-6 w-6 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Logo overlay at top-left */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-2 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10">
                    <div className={`flex h-6 w-6 items-center justify-center rounded-md ${video.logoBg} text-white font-bold text-[11px]`}>
                      {video.logoLetter}
                    </div>
                    <span className="text-[11px] font-semibold text-white tracking-wide">
                      {video.source}
                    </span>
                  </div>

                  {/* Duration at bottom-right */}
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 text-[10px] font-medium text-white tracking-wide">
                    {video.duration}
                  </div>
                </div>

                {/* Card Title Details */}
                <div className="p-4 border-t border-ink-50">
                  <h4 className="font-sans text-[15px] font-medium text-ink-900 line-clamp-1 group-hover:text-clay-600 transition-colors">
                    {video.title}
                  </h4>
                  <p className="text-[12px] text-ink-500 mt-1 flex items-center gap-1.5">
                    <Play className="h-3 w-3" /> Watch Video Interview
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Two-column Editorial and Article Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-20 lg:mt-24">
          
          {/* Left Column: Editorial Information */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-[12px] font-semibold text-clay-600 uppercase tracking-[0.15em] mb-3">
              AS FEATURED IN
            </span>
            <h3 className="font-display font-medium text-ink-900 text-3xl sm:text-4xl leading-[1.2] mb-6">
              A space where <br />
              conversations create <span className="text-clay-600 italic">positive change</span>.
            </h3>
            
            <p className="font-sans text-[16px] text-ink-700 leading-relaxed mb-8">
              We have designed Kappiness in such a way that just being there should make clients feel good. 
              By introducing our unique mental health cafés and licensed online counselling services, 
              we are creating a supportive, welcoming environment where professional care is normal and stigma is left behind.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <CTAButton
                variant="primary"
                onClick={() => setActiveClippingLightbox(clippings[activeClippingIndex].src)}
                leadingIcon={<BookOpen className="h-5 w-5" />}
              >
                Read Full Story
              </CTAButton>
              <CTAButton
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                leadingIcon={<WhatsAppMark className="h-5 w-5" />}
                onClick={() =>
                  track("whatsapp_click", {
                    cta_id: "media_recognition_whatsapp",
                    location: "media_recognition",
                    cta_label: "Chat on WhatsApp",
                    cta_type: "whatsapp",
                    destination: contact.whatsappHref,
                  })
                }
              >
                Chat on WhatsApp
              </CTAButton>
            </div>
          </div>

          {/* Right Column: Premium Newspaper Article Carousel */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Carousel Container */}
            <div 
              onMouseEnter={() => setIsClippingPaused(true)}
              onMouseLeave={() => setIsClippingPaused(false)}
              className="relative w-full max-w-[560px] aspect-[4/5] bg-white rounded-[24px] border border-ink-150 shadow-md transition-all duration-300 hover:rotate-1 hover:shadow-lg overflow-hidden group"
            >
              
              {/* Inner sliding container */}
              <div className="relative w-full h-full">
                <Image
                  src={clippings[activeClippingIndex].src}
                  alt={clippings[activeClippingIndex].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover object-top select-none pointer-events-none transition-all duration-500 ease-in-out"
                  priority
                />

                {/* Subtle gradient overlay to indicate click-to-expand */}
                <div 
                  onClick={() => setActiveClippingLightbox(clippings[activeClippingIndex].src)}
                  className="absolute inset-0 bg-black/0 cursor-zoom-in transition-all duration-300 group-hover:bg-black/10 flex items-center justify-center"
                >
                  <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-ink-900 px-4 py-2.5 rounded-full shadow-md text-xs font-semibold tracking-wide transition-opacity duration-300">
                    <BookOpen className="h-4 w-4" /> Click to Expand Clipping
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button 
                onClick={prevClipping}
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 border border-ink-100 text-ink-700 shadow-sm transition-all duration-200 hover:bg-white hover:scale-105 active:scale-95 focus:outline-none z-10"
                aria-label="Previous clipping"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button 
                onClick={nextClipping}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 border border-ink-100 text-ink-700 shadow-sm transition-all duration-200 hover:bg-white hover:scale-105 active:scale-95 focus:outline-none z-10"
                aria-label="Next clipping"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-2 mt-5">
              {clippings.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveClippingIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-350 ${
                    idx === activeClippingIndex ? "w-6 bg-clay-500" : "w-2 bg-ink-200"
                  }`}
                  aria-label={`Go to clipping ${idx + 1}`}
                />
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideoId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoId(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[800px] aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10"
            >
              <button 
                onClick={() => setActiveVideoId(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 transition-all duration-200 hover:bg-black/85 hover:scale-105 active:scale-95 focus:outline-none z-10"
                aria-label="Close video player"
              >
                <X className="h-5 w-5" />
              </button>
              
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                title="YouTube Video Player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Newspaper Clipping Lightbox Modal */}
      <AnimatePresence>
        {activeClippingLightbox && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveClippingLightbox(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[640px] aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-2xl"
            >
              <button 
                onClick={() => setActiveClippingLightbox(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 transition-all duration-200 hover:bg-black/85 hover:scale-105 active:scale-95 focus:outline-none z-10"
                aria-label="Close clipping reader"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="relative w-full h-full overflow-y-auto">
                <Image
                  src={activeClippingLightbox}
                  alt="Expanded Newspaper Clipping"
                  width={1200}
                  height={1500}
                  className="w-full h-auto object-contain select-none pointer-events-none"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
