import type { Metadata } from "next";
import { DisclaimerContent } from "./DisclaimerContent";

export const metadata: Metadata = {
  title: "Professional Disclaimer | Kappiness — Online Counselling Kerala",
  description:
    "Read the Kappiness Professional Disclaimer. Online consultations are not emergency services. Learn about our service scope, therapist credentials, and outcome policies.",
  alternates: {
    canonical: "/disclaimer",
  },
  openGraph: {
    title: "Professional Disclaimer | Kappiness",
    description:
      "Read the Kappiness Professional Disclaimer. Online consultations are not emergency services. Learn about our service scope, therapist credentials, and outcome policies.",
    url: "/disclaimer",
    type: "website",
  },
};

export default function DisclaimerPage() {
  return <DisclaimerContent />;
}
