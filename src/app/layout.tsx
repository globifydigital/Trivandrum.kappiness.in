import type { Metadata, Viewport } from "next";
import Script from "next/script";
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
  metadataBase: new URL("https://trivandrum.kappiness.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Psychologist in Trivandrum - In-Person Counselling | Kappiness",
    description: "In-person and offline counselling in Trivandrum. Licensed psychologists in Vazhuthacaud for anxiety, depression, marriage counselling, family therapy, and child psychology.",
    url: "https://trivandrum.kappiness.in",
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
      <head>
        {/* Google Consent Mode v2 & Analytics Setup */}
        {/* eslint-disable-next-line @next/next/next-script-for-ga */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;

              // Google Consent Mode v2 Default State
              gtag('consent', 'default', {
                'analytics_storage': 'granted',
                'ad_storage': 'granted',
                'ad_user_data': 'granted',
                'ad_personalization': 'granted',
                'wait_for_update': 500
              });

              gtag('js', new Date());
            `,
          }}
        />
        {/* Load direct GA4 gtag.js ONLY when GTM is not active to prevent duplicate pageviews */}
        {!(process.env.NEXT_PUBLIC_GTM_ID && !process.env.NEXT_PUBLIC_GTM_ID.includes("XXX")) && (
          <>
            {/* eslint-disable-next-line @next/next/next-script-for-ga */}
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID && !process.env.NEXT_PUBLIC_GA_ID.includes("XXX") ? process.env.NEXT_PUBLIC_GA_ID : "G-DF1WH4P2FT"}`}
            />
            {/* eslint-disable-next-line @next/next/next-script-for-ga */}
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID && !process.env.NEXT_PUBLIC_GA_ID.includes("XXX") ? process.env.NEXT_PUBLIC_GA_ID : "G-DF1WH4P2FT"}', {
                    debug_mode: ${process.env.NEXT_PUBLIC_GA_DEBUG_MODE === "true" || process.env.NODE_ENV !== "production"},
                    send_page_view: true
                  });
                `,
              }}
            />
          </>
        )}
      </head>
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
