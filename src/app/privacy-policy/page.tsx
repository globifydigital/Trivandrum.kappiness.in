import type { Metadata } from "next";
import { PrivacyPolicyContent } from "./PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Kappiness — Online Counselling Kerala",
  description:
    "Read our Privacy Policy to understand how we collect, protect, and process your personal and medical information. Fully compliant with Google Ads, GDPR, and Indian DPDPA principles.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Kappiness",
    description:
      "Read our Privacy Policy to understand how we collect, protect, and process your personal and medical information.",
    url: "/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
