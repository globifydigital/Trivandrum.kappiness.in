"use client";

import Script from "next/script";
import { analyticsConfig } from "@/config/analytics";

export function GoogleAds() {
  const { googleAdsId, ga4Id } = analyticsConfig;
  if (!analyticsConfig.enabled || !googleAdsId) return null;
  // If GA4 already loaded gtag.js, we only need the config call.
  const needsSrc = !ga4Id;

  return (
    <>
      {needsSrc ? (
        <Script
          id="gads-src"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
        />
      ) : null}
      <Script id="gads-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          window.gtag('js', new Date());
          window.gtag('config', '${googleAdsId}', { allow_enhanced_conversions: true });
        `}
      </Script>
    </>
  );
}
