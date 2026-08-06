"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquareQuote, Clock, CalendarDays, Globe, Lock, Laptop, IndianRupee, Users, HelpCircle } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  icon: any;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, icon: Icon, isOpen, onClick }: FAQItemProps) {
  const uniqueId = useId();
  const buttonId = `faq-btn-${uniqueId}`;
  const panelId = `faq-panel-${uniqueId}`;

  return (
    <div 
      className={`bg-white rounded-[20px] transition-all duration-300 overflow-hidden ${
        isOpen ? "shadow-[var(--shadow-card-hover)] border-ink-100" : "shadow-[var(--shadow-card-rest)] border-transparent"
      } border`}
    >
      <button
        type="button"
        id={buttonId}
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full px-6 py-5 flex items-center gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sage-500 rounded-[20px] transition-colors"
      >
        <div className="h-10 w-10 shrink-0 rounded-full bg-sage-50 text-clay-700 flex items-center justify-center">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <div className="flex-grow font-sans font-medium text-ink-900 text-[16px] pr-4">
          {question}
        </div>
        <div className={`shrink-0 transition-transform duration-300 text-ink-400 ${isOpen ? "rotate-180" : "rotate-0"}`}>
          <ChevronDown className="h-5 w-5" strokeWidth={2} />
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 pt-1 pl-[80px]">
              <p className="font-sans text-[15px] text-ink-600 leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const faqs = [
  {
    icon: MessageSquareQuote,
    question: "Is online counselling really effective?",
    answer: "Yes, research shows that online counselling can be as effective as in-person therapy for most concerns. It offers convenience, comfort and consistency — key factors in successful therapy.",
  },
  {
    icon: Lock,
    question: "How is my privacy protected?",
    answer: "We use bank-level encryption for all our video sessions. Your personal data is strictly confidential and is never shared with third parties without your explicit consent.",
  },
  {
    icon: Clock,
    question: "How do I book a session?",
    answer: "Simply click on any 'Call Now' or 'WhatsApp' button to connect directly with our team and schedule your session at a time that works for you.",
  },
  {
    icon: Laptop,
    question: "What technology do I need for sessions?",
    answer: "You just need a smartphone, tablet, or computer with a working camera, microphone, and a stable internet connection. Our platform works directly in your web browser.",
  },
  {
    icon: CalendarDays,
    question: "Can I reschedule or cancel a session?",
    answer: "Yes, you can reschedule or cancel your session up to 24 hours before the scheduled time without any charges through your dashboard.",
  },
  {
    icon: IndianRupee,
    question: "What are the session fees?",
    answer: "Our session fees vary depending on the psychologist's experience and specialization. You can see the exact fee on each psychologist's profile before booking.",
  },
  {
    icon: Globe,
    question: "Do you offer counselling in regional languages?",
    answer: "Yes! Many of our psychologists are fluent in Malayalam, English, and other regional languages to ensure you can express yourself comfortably.",
  },
  {
    icon: Users,
    question: "Can couples or family join a session together?",
    answer: "Absolutely. We offer specialized relationship and family counselling where multiple people can join the session either from the same device or from different locations.",
  },
  {
    icon: HelpCircle,
    question: "What if I'm not comfortable on the first call?",
    answer: "Finding the right therapist is crucial. If you feel your current psychologist isn't the right fit, our care team will help you switch to someone else at no additional cost.",
  },
];

import {
  TRIVANDRUM_FAQS,
  COUPLE_FAQS,
  CHILD_FAQS,
  DEPRESSION_ANXIETY_FAQS,
  FAMILY_FAQS
} from "@/data/trivandrum-campaign";

export interface FAQData {
  icon: any;
  question: string;
  answer: string;
}

export type CampaignType = "trivandrum" | "couple" | "child" | "depression-anxiety" | "family";

export function FAQAccordion({ campaign }: { campaign?: CampaignType }) {
  let activeItems = faqs;
  if (campaign === "trivandrum") activeItems = TRIVANDRUM_FAQS;
  else if (campaign === "couple") activeItems = COUPLE_FAQS;
  else if (campaign === "child") activeItems = CHILD_FAQS;
  else if (campaign === "depression-anxiety") activeItems = DEPRESSION_ANXIETY_FAQS;
  else if (campaign === "family") activeItems = FAMILY_FAQS;

  // By default, the first item is open
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split into two columns for desktop
  const leftColumnFaqs = activeItems.filter((_, i) => i % 2 === 0);
  const rightColumnFaqs = activeItems.filter((_, i) => i % 2 !== 0);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 lg:gap-6 mt-16">
      {/* Left Column */}
      <div className="flex-1 flex flex-col gap-4">
        {leftColumnFaqs.map((faq, index) => {
          const originalIndex = index * 2;
          return (
            <FAQItem
              key={originalIndex}
              icon={faq.icon}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === originalIndex}
              onClick={() => toggleItem(originalIndex)}
            />
          );
        })}
      </div>
      
      {/* Right Column */}
      <div className="flex-1 flex flex-col gap-4">
        {rightColumnFaqs.map((faq, index) => {
          const originalIndex = index * 2 + 1;
          return (
            <FAQItem
              key={originalIndex}
              icon={faq.icon}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === originalIndex}
              onClick={() => toggleItem(originalIndex)}
            />
          );
        })}
      </div>
    </div>
  );
}
