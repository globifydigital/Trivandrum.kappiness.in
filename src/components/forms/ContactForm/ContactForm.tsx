"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { track } from "@/lib/analytics";
import { HoneypotField, readHoneypot } from "@/components/forms/fields/HoneypotField";

interface FormData {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
}

const TOPICS = [
  { value: "anxiety", label: "Anxiety & Stress" },
  { value: "depression", label: "Depression & Low Mood" },
  { value: "relationship", label: "Relationship Counseling" },
  { value: "personal-growth", label: "Personal Development" },
  { value: "other", label: "Other Support" },
];

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    let val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    if (name === "phone" && typeof val === "string") {
      val = val.replace(/[^0-9+\s-]/g, "");
    }
    setFormData((prev) => ({ ...prev, [name]: val }));
    setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Basic Validation
    if (!formData.name.trim()) return setValidationError("Please enter your name");
    if (!formData.email.trim()) return setValidationError("Please enter your email");
    if (!formData.phone.trim()) return setValidationError("Please enter your phone number");

    // Robust phone validation: strip non-digits and verify length
    const phoneClean = formData.phone.replace(/\D/g, "");
    const isValidPhone = 
      (phoneClean.length === 10) || 
      (phoneClean.length === 11 && phoneClean.startsWith("0")) || 
      (phoneClean.length === 12 && phoneClean.startsWith("91"));

    if (!isValidPhone) {
      return setValidationError("Please enter a valid 10-digit phone number");
    }

    if (!formData.topic) return setValidationError("Please select a discussion topic");
    if (!formData.message.trim()) return setValidationError("Please enter your message");
    if (!formData.consent) return setValidationError("You must agree to the privacy policy consent");

    setIsSubmitting(true);
    setSubmitStatus("idle");


    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ...readHoneypot(form),
          service: formData.topic,
          formType: "Contact Form",
          page: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });

      if (response.ok) {
        track("form_submit", {
          form_id: "contact_form",
          form_name: "Contact Us Form",
          form_location: "contact_page",
          location: "contact_page",
          cta_id: "contact_form_submit",
          cta_type: "form",
          topic: formData.topic,
        });
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          topic: "",
          message: "",
          consent: false,
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (err) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative rounded-[28px] border border-cream-sunken bg-white p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-card-rest)] overflow-hidden">
      
      {/* Background Accent Decorative Shape */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-sage-50/50 rounded-bl-[100px] pointer-events-none -z-10" />

      <h3 className="font-display font-medium text-ink-900 text-2xl mb-2">
        Send a Message
      </h3>
      <p className="text-sm text-ink-500 mb-6">
        Have questions? Fill out the form below, and our coordinator will respond to you within 2 hours.
      </p>

      <AnimatePresence mode="wait">
        {submitStatus === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-12 px-4"
          >
            <div className="h-16 w-16 bg-sage-100 rounded-full flex items-center justify-center text-sage-600 mb-4 border border-sage-200">
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} />
            </div>
            <h4 className="font-display font-medium text-ink-900 text-xl mb-2">
              Message Sent!
            </h4>
            <p className="text-sm text-ink-700 max-w-[32ch] leading-relaxed">
              Thank you for reaching out. A coordinator will get back to you shortly via WhatsApp or Email.
            </p>
            <button
              onClick={() => setSubmitStatus("idle")}
              className="mt-6 text-sm font-semibold text-sage-700 hover:text-clay-600 transition-colors"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-5"
          >
            <HoneypotField />
            {/* Input field validation error */}
            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 p-3.5 bg-clay-50/50 text-clay-700 border border-clay-200 rounded-xl text-sm font-medium"
              >
                <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                <span>{validationError}</span>
              </motion.div>
            )}

            {/* General Submission Error */}
            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 p-3.5 bg-clay-50/50 text-clay-700 border border-clay-200 rounded-xl text-sm font-medium"
              >
                <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                <span>Something went wrong. Please try again or call support.</span>
              </motion.div>
            )}

            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1.5 pl-1">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className="w-full h-12 px-4 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] transition-all"
              />
            </div>

            {/* Email & Phone Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1.5 pl-1">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. rahul@example.com"
                  className="w-full h-12 px-4 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1.5 pl-1">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 96561 91761"
                  className="w-full h-12 px-4 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] transition-all"
                />
              </div>
            </div>

            {/* Topic Select */}
            <div>
              <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1.5 pl-1">
                How can we support you?
              </label>
              <div className="relative">
                <select
                  id="contact-topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] appearance-none transition-all cursor-pointer"
                >
                  <option value="">Select a service category...</option>
                  {TOPICS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-ink-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1.5 pl-1">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                maxLength={5000}
                placeholder="Briefly describe what you'd like to work through..."
                className="w-full px-4 py-3 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] transition-all resize-none"
              />
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3 pl-1">
              <input
                id="contact-consent"
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="mt-1 h-4 w-4 rounded border-cream-sunken text-sage-600 focus:ring-sage-500"
              />
              <label htmlFor="contact-consent" className="text-xs text-ink-500 leading-normal cursor-pointer select-none">
                I agree to be contacted via WhatsApp/Call/Email and consent to the collection of my details in alignment with the{" "}
                <a href="/privacy-policy" target="_blank" className="text-sage-600 hover:underline font-medium">
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-full bg-sage-500 text-white font-medium text-[15px] hover:bg-sage-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_12px_-4px_rgba(91,130,80,0.3)] disabled:opacity-50 disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <span>Send Message</span>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
