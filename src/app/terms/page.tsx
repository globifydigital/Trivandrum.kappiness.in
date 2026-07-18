import type { Metadata } from "next";
import { TermsContent } from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions | Kappiness — Online Counselling Kerala",
  description:
    "Review the Terms & Conditions of Kappiness Online Consultation. Understand booking rules, cancellation, rescheduling, refunds, and clinical disclaimers.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms & Conditions | Kappiness",
    description:
      "Review the Terms & Conditions of Kappiness Online Consultation. Understand booking rules, cancellation, rescheduling, refunds, and clinical disclaimers.",
    url: "/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return <TermsContent />;
}
