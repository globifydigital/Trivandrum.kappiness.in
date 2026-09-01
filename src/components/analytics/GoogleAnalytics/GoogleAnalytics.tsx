"use client";

import Script from "next/script";
import { analyticsConfig } from "@/config/analytics";

/**
 * Google Analytics (gtag.js) is mounted directly in RootLayout (<head>) in src/app/layout.tsx
 * to meet Google's requirement of being placed immediately after the <head> element
 * without duplicate tags.
 */
export function GoogleAnalytics() {
  return null;
}
