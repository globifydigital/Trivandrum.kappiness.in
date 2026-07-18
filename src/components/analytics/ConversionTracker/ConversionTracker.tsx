"use client";

import { analyticsConfig } from "@/config/analytics";
import { GoogleTagManager } from "../GoogleTagManager";
import { GoogleAnalytics } from "../GoogleAnalytics";
import { GoogleAds } from "../GoogleAds";
import { MicrosoftClarity } from "../MicrosoftClarity";

/**
 * ConversionTracker — mounts every analytics surface based on env config.
 *
 * Loading strategy:
 *  • If GTM is configured, GA4 + Google Ads are expected to route through it,
 *    so we skip their standalone scripts (avoids double-counted events).
 *  • If GTM is not configured, GA4 and Google Ads mount directly via gtag.js.
 *  • Microsoft Clarity always mounts independently (lazyOnload).
 */
export function ConversionTracker() {
  const hasGTM = Boolean(analyticsConfig.enabled && analyticsConfig.gtmId);

  return (
    <>
      {hasGTM ? (
        <GoogleTagManager />
      ) : (
        <>
          <GoogleAnalytics />
          <GoogleAds />
        </>
      )}
      <MicrosoftClarity />
    </>
  );
}
