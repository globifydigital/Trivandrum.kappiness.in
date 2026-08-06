export const siteConfig = {
  name: "Kappiness",
  tagline: "COUNSELLING  |  WELLNESS  |  YOU",
  url: "https://trivandrum.kappiness.in",
  description:
    "In-person and offline counselling in Trivandrum. Licensed psychologists in Vazhuthacaud for anxiety, depression, marriage counselling, and child therapy.",
} as const;

const WHATSAPP_NUMBER = "919656191761";
const WHATSAPP_MESSAGE = "Hi, I would like to book an appointment.";

export const contact = {
  phone: "+919656191761",
  phoneDisplay: "+91 96561 91761",
  whatsapp: WHATSAPP_NUMBER,
  whatsappMessage: WHATSAPP_MESSAGE,
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  email: "infokappiness@gmail.com",
  hours: "9 AM – 9 PM IST · Every day",
} as const;

export const company = {
  name: "Kappiness Mental Health and Therapeutic Centre",
  address: "Tc 16/233 Evra 325 A Eswaravilasam Road Jagathy, Near Carmel Higher Secondary School, Cotton Hill, Vazhuthacaud, Thiruvananthapuram, Kerala 695014",
  addressShort: "Vazhuthacaud, Thiruvananthapuram, Kerala",
} as const;

export const nav = {
  primary: [
    { label: "Psychologists", href: "/#psychologists" },
    { label: "Services", href: "/#services" },
    { label: "FAQ", href: "/#faq" },
    { label: "About Us", href: "/#why-kappiness" },
  ],
  ctaLabel: "Call Now",
  ctaHref: `tel:${contact.phone}`,
} as const;
