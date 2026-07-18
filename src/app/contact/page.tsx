import type { Metadata } from "next";
import { ContactPageContent } from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us | Kappiness — Online Counselling Kerala",
  description:
    "Get in touch with the Kappiness support team. Call us, text on WhatsApp, or send a message to coordinate your confidential mental health consultation with a licensed psychologist.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Kappiness",
    description:
      "Get in touch with the Kappiness support team. Call us, text on WhatsApp, or send a message to coordinate your confidential mental health consultation.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
