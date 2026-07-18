import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import {
  ConversionTracker,
  GoogleTagManagerNoScript,
  MicrosoftClarity,
} from "@/components/analytics";
import { LeadConnectorChat } from "@/components/integrations/LeadConnectorChat/LeadConnectorChat";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kappiness — Talk to a Licensed Online Psychologist in Kerala",
  description:
    "Confidential online counselling in Malayalam and English for anxiety, depression, stress, relationships and emotional wellbeing. Licensed psychologists. Same-day appointments.",
  metadataBase: new URL("https://onlineconsultation.kappiness.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kappiness — Talk to a Licensed Online Psychologist in Kerala",
    description: "Confidential online counselling in Malayalam and English for anxiety, depression, stress, relationships and emotional wellbeing. Licensed psychologists.",
    url: "https://onlineconsultation.kappiness.in",
    siteName: "Kappiness",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kappiness — Talk to a Licensed Online Psychologist in Kerala",
    description: "Confidential online counselling in Malayalam and English for anxiety, depression, stress, relationships and emotional wellbeing. Licensed psychologists.",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF7F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="bg-cream-base text-ink-900 font-sans antialiased" suppressHydrationWarning>
        <GoogleTagManagerNoScript />
        <ConversionTracker />
        <MicrosoftClarity />
        <LeadConnectorChat />
        {children}
      </body>
    </html>
  );
}
