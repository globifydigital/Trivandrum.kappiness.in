import type { Metadata } from "next";
import { TermsContent } from "../terms/TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service | Kappiness — Online Counselling Kerala",
  description:
    "Review the Terms of Service of Kappiness Online Consultation. Understand booking rules, cancellation, rescheduling, refunds, and clinical disclaimers.",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Kappiness",
    description:
      "Review the Terms of Service of Kappiness Online Consultation. Understand booking rules, cancellation, rescheduling, refunds, and clinical disclaimers.",
    url: "/terms-of-service",
    type: "website",
  },
};

export default function TermsOfServicePage() {
  return <TermsContent />;
}
