export const siteConfig = {
  name: "Kappiness",
  tagline: "COUNSELLING  |  WELLNESS  |  YOU",
  url: "https://onlineconsultation.kappiness.in",
  description:
    "Confidential online counselling in Malayalam and English for anxiety, depression, stress, relationships and emotional wellbeing.",
} as const;

const WHATSAPP_NUMBER = "919656191761";
const WHATSAPP_MESSAGE = "Hi, I would like to book an appointment.";

export const contact = {
  phone: "+919656191761",
  phoneDisplay: "+91 96561 91761",
  whatsapp: WHATSAPP_NUMBER,
  whatsappMessage: WHATSAPP_MESSAGE,
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  email: "hello@kappinessonline.com",
  hours: "9 AM – 9 PM IST · Every day",
} as const;

export const nav = {
  primary: [
    { label: "Psychologists", href: "#psychologists" },
    { label: "Services", href: "#services" },
    { label: "FAQ", href: "#faq" },
    { label: "About Us", href: "#about" },
  ],
  ctaLabel: "Book Consultation",
  ctaHref: "/booking",
} as const;
