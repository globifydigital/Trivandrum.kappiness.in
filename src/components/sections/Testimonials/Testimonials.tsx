"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Star, ShieldCheck, CalendarCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { TestimonialCard } from "@/components/shared/Cards/TestimonialCard";
import { testimonialsData } from "@/data/testimonials";
import { fadeInUpSm } from "@/animations/variants";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(3);
  const [isHovered, setIsHovered] = useState(false);
  const autoSlideTimer = useRef<NodeJS.Timeout | null>(null);

  // Update visible slides based on viewport width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleSlides(1);
      } else if (window.innerWidth < 1024) {
        setVisibleSlides(2);
      } else {
        setVisibleSlides(3);
      }
    };

    handleResize(); // Call initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = testimonialsData.length;
  const maxIndex = totalSlides - visibleSlides;

  // Keep currentIndex bounded if visibleSlides changes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(Math.max(0, maxIndex));
    }
  }, [visibleSlides, maxIndex, currentIndex]);

  // Auto slide effect
  useEffect(() => {
    if (isHovered) {
      if (autoSlideTimer.current) clearInterval(autoSlideTimer.current);
      return;
    }

    autoSlideTimer.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (prevIndex >= maxIndex) {
          return 0; // Wrap back to start
        }
        return prevIndex + 1;
      });
    }, 2000);

    return () => {
      if (autoSlideTimer.current) clearInterval(autoSlideTimer.current);
    };
  }, [isHovered, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex === 0) {
        return maxIndex; // Wrap to end
      }
      return prevIndex - 1;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex >= maxIndex) {
        return 0; // Wrap to start
      }
      return prevIndex + 1;
    });
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden" id="testimonials">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Real Stories. Real Healing."
          labelVariant="chip"
          labelIcon={<Heart className="fill-current text-sage-600" />}
          headline={<>Trusted by Thousands.<br className="hidden md:block"/> Loved by Families Across Kerala.</>}
          subheading="Every journey is unique. Here's what our clients have to say about their experience with Kappiness."
        />

        {/* Carousel Container */}
        <div 
          className="relative mt-16 px-0 md:px-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Slide Window */}
          <div className="overflow-hidden rounded-[32px] p-2 -m-2">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleSlides)}%)`
              }}
            >
              {testimonialsData.map((testimonial, index) => (
                <div 
                  key={index} 
                  className="flex-shrink-0 px-2 lg:px-3"
                  style={{ width: `${100 / visibleSlides}%` }}
                >
                  <TestimonialCard
                    name={testimonial.name}
                    location={testimonial.location}
                    quote={testimonial.quote}
                    imageSrc={testimonial.imageSrc}
                    rating={testimonial.rating}
                    className="h-full border border-cream-raised/40 hover:border-sage-200/50 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 hidden xl:flex h-12 w-12 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-[var(--shadow-card-rest)] hover:bg-cream-base hover:text-ink-900 transition-colors"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 hidden xl:flex h-12 w-12 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-[var(--shadow-card-rest)] hover:bg-cream-base hover:text-ink-900 transition-colors"
            aria-label="Next testimonials"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === i 
                  ? "w-8 bg-clay-600" 
                  : "w-2.5 bg-ink-200 hover:bg-ink-300"
              }`}
              aria-label={`Go to slide group ${i + 1}`}
            />
          ))}
        </div>

        {/* Privacy Disclaimer */}
        <p className="text-center mt-6 text-[12px] font-sans text-ink-500 italic">
          To protect the privacy of our clients, all names have been changed and profile images are AI-generated.
        </p>

        {/* Stats Strip */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeInUpSm}
          className="mt-12 lg:mt-16 bg-cream-base border border-ink-200/50 rounded-[24px] p-6 lg:px-10 lg:py-8 grid grid-cols-2 md:flex md:flex-row items-center md:justify-between gap-x-4 gap-y-6 md:gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center">
              <Users className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-display font-medium text-ink-900 text-[20px]">100,000+</div>
              <div className="font-sans text-[13px] text-ink-600 leading-tight">Sessions Completed</div>
            </div>
          </div>
          
          <div className="w-px h-12 bg-ink-200 hidden md:block"></div>
          
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center">
              <Star className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-display font-medium text-ink-900 text-[20px]">4.9/5</div>
              <div className="font-sans text-[13px] text-ink-600 leading-tight">Google Rating</div>
            </div>
          </div>

          <div className="w-px h-12 bg-ink-200 hidden md:block"></div>

          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center">
              <Users className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-display font-medium text-ink-900 text-[20px]">20,000+</div>
              <div className="font-sans text-[13px] text-ink-600 leading-tight">Happy Clients</div>
            </div>
          </div>

          <div className="w-px h-12 bg-ink-200 hidden md:block"></div>

          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-display font-medium text-ink-900 text-[20px]">100%</div>
              <div className="font-sans text-[13px] text-ink-600 leading-tight">Confidential</div>
            </div>
          </div>

          <div className="w-px h-12 bg-ink-200 hidden md:block"></div>

          <div className="flex items-center gap-4 col-span-2 justify-self-center md:col-span-1 md:justify-self-auto">
            <div className="h-12 w-12 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center">
              <CalendarCheck className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-display font-medium text-ink-900 text-[20px]">4+ Years</div>
              <div className="font-sans text-[13px] text-ink-600 leading-tight">Of Trusted Care</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
