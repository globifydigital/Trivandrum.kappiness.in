"use client";

import Script from "next/script";
import { analyticsConfig } from "@/config/analytics";

export function GoogleAnalytics() {
  const id = analyticsConfig.ga4Id;
  if (!analyticsConfig.enabled || !id) return null;

  return (
    <>
      <Script
        id="ga4-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${id}', { send_page_view: true, anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
