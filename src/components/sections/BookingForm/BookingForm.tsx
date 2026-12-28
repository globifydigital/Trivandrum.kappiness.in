"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, Phone, MessageSquare } from "lucide-react";
import { contact } from "@/config/site";
import { track } from "@/lib/analytics";
import { HoneypotField, readHoneypot } from "@/components/forms/fields/HoneypotField";

interface BookingFormData {
  name: string;
  phone: string;
  service: string;
  preferredTime: string;
}

const SERVICES_OPTIONS = [
  { value: "individual", label: "Individual Therapy" },
  { value: "couple", label: "Couple Counselling" },
  { value: "child", label: "Child & Teen Psychology" },
  { value: "family", label: "Family Therapy" },
  { value: "premarital", label: "Premarital Counselling" },
  { value: "not-sure", label: "Not sure - I need guidance" },
];

const TIME_OPTIONS = [
  { value: "morning", label: "Morning Slot" },
  { value: "afternoon", label: "Afternoon Slot" },
  { value: "evening", label: "Evening Slot" },
];

export function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    service: defaultService,
    preferredTime: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "phone") {
      // Allow only numbers, +, spaces, and dashes
      const sanitized = value.replace(/[^0-9+\s-]/g, "");
      setFormData((prev) => ({ ...prev, [name]: sanitized }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!formData.name.trim()) return setValidationError("Please enter your name");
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

    setIsSubmitting(true);
    setSubmitStatus("idle");


    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...readHoneypot(form),
          formType: "Booking Form",
          name: formData.name,
          phone: formData.phone,
          service: formData.service || defaultService || "general",
          topic: formData.service || defaultService || "general",
          preferredSlot: formData.preferredTime || "Anytime",
          preferredTime: formData.preferredTime || "Anytime",
          message: `Preferred Slot: ${formData.preferredTime || "Anytime"}`,
          email: "no-email@kappiness.in",
          page: typeof window !== "undefined" ? window.location.pathname : "",
          consent: true,
        }),
      });

      if (response.ok) {
        track("form_submit", {
          form_id: "booking_block_form",
          form_name: "Appointment Booking Form",
          form_location: "booking_block",
          location: "booking_form",
          cta_id: "booking_form_submit",
          cta_type: "form",
          service: formData.service || defaultService || "general",
          preferred_time: formData.preferredTime,
        });
        setSubmitStatus("success");
        setFormData({
          name: "",
          phone: "",
          service: defaultService,
          preferredTime: "",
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
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-cream-base" id="booking-block">
      <div className="mx-auto max-w-[720px]">
        <div className="relative rounded-[28px] border border-cream-sunken bg-white p-6 sm:p-8 lg:p-12 shadow-[var(--shadow-card-hover)] overflow-hidden text-center sm:text-left">
          
          <h2 className="font-display font-medium text-ink-900 text-3xl sm:text-4xl mb-3 text-center">
            Book Your Appointment in Trivandrum
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-600 mb-8 text-center max-w-[500px] mx-auto">
            Sessions available Monday to Saturday, morning and evening slots.<br/>
            Response within 2 hours during working hours.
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
                <h4 className="font-display font-medium text-ink-900 text-2xl mb-2">
                  Request Submitted!
                </h4>
                <p className="text-sm text-ink-700 max-w-[36ch] leading-relaxed">
                  We will call you within 2 hours to confirm your slot. Your information is completely confidential.
                </p>
                <button
                  onClick={() => setSubmitStatus("idle")}
                  className="mt-6 text-sm font-semibold text-sage-700 hover:text-clay-600 transition-colors"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <HoneypotField />
                {validationError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3.5 bg-clay-50 text-clay-700 border-l-4 border-clay-500 rounded-r-xl text-sm font-medium"
                  >
                    <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>{validationError}</span>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3.5 bg-clay-50 text-clay-700 border-l-4 border-clay-500 rounded-r-xl text-sm font-medium"
                  >
                    <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                    <span>Something went wrong. Please try again or call support.</span>
                  </motion.div>
                )}

                <div>
                  <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2 pl-1 text-left">
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full h-12 px-4 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2 pl-1 text-left">
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 96561 91761"
                    className="w-full h-12 px-4 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-service" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2 pl-1 text-left">
                      Service Needed (Optional)
                    </label>
                    <div className="relative">
                      <select
                        id="booking-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full h-12 px-4 pr-10 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] appearance-none transition-all cursor-pointer"
                      >
                        <option value="">Select a service...</option>
                        {SERVICES_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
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

                  <div>
                    <label htmlFor="booking-time" className="block text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2 pl-1 text-left">
                      Preferred Day/Time (Optional)
                    </label>
                    <div className="relative">
                      <select
                        id="booking-time"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full h-12 px-4 pr-10 rounded-xl border border-cream-sunken bg-cream-base/10 text-ink-900 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white text-[15px] appearance-none transition-all cursor-pointer"
                      >
                        <option value="">Select preferred time...</option>
                        {TIME_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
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
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 h-14 rounded-full bg-sage-500 text-white font-medium text-[16px] hover:bg-sage-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_12px_-4px_rgba(91,130,80,0.3)] disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <span>Request My Appointment</span>
                    )}
                  </button>

                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      track("whatsapp_click", {
                        cta_id: "booking_form_whatsapp",
                        location: "booking_form",
                        cta_label: "Chat to Book via WhatsApp",
                        cta_type: "whatsapp",
                        destination: contact.whatsappHref,
                      });
                    }}
                    className="flex-1 h-14 rounded-full border border-emerald-500 text-emerald-600 bg-emerald-50/10 font-medium text-[16px] hover:bg-emerald-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>Chat to Book via WhatsApp</span>
                  </a>
                </div>

                <div className="text-center text-xs text-ink-400 mt-4 leading-normal">
                  We will call you within 2 hours to confirm your slot.<br/>
                  Your information is completely confidential.
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
