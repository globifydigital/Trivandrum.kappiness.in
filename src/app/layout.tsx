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
  title: "Psychologist in Trivandrum - In-Person Counselling | Kappiness",
  description:
    "In-person and offline counselling in Trivandrum. Licensed psychologists in Vazhuthacaud for anxiety, depression, marriage counselling, family therapy, and child psychology.",
  metadataBase: new URL("https://onlineconsultation.kappiness.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Psychologist in Trivandrum - In-Person Counselling | Kappiness",
    description: "In-person and offline counselling in Trivandrum. Licensed psychologists in Vazhuthacaud for anxiety, depression, marriage counselling, family therapy, and child psychology.",
    url: "https://onlineconsultation.kappiness.in",
    siteName: "Kappiness",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Psychologist in Trivandrum - In-Person Counselling | Kappiness",
    description: "In-person and offline counselling in Trivandrum. Licensed psychologists in Vazhuthacaud for anxiety, depression, marriage counselling, family therapy, and child psychology.",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-clay-500 focus:text-cream-base focus:rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sage-500 focus:ring-offset-cream-base"
        >
          Skip to main content
        </a>
        <GoogleTagManagerNoScript />
        <ConversionTracker />
        <MicrosoftClarity />
        <LeadConnectorChat />
        {children}
      </body>
    </html>
  );
}
