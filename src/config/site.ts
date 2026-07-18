export const siteConfig = {
  name: "Kappiness",
  tagline: "COUNSELLING  |  WELLNESS  |  YOU",
  url: "https://kappinessonline.com",
  description:
    "Confidential online counselling in Malayalam and English for anxiety, depression, stress, relationships and emotional wellbeing.",
} as const;

export const contact = {
  phone: "+919656191761",
  phoneDisplay: "+91 96561 91761",
  whatsapp: "919656191761",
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
  ctaLabel: "Call Now for Consultation",
  ctaHref: "tel:+919656191761",
} as const;
