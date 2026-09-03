const truthy = (v: string | undefined) =>
  typeof v === "string" && v.length > 0 && !v.includes("XXX");

const explicitlyEnabled =
  process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";
const isProd = process.env.NODE_ENV === "production";
const isDebug =
  process.env.NEXT_PUBLIC_GA_DEBUG_MODE === "true" ||
  (typeof window !== "undefined" && window.location.search.includes("debug_ga=true"));

export const analyticsConfig = {
  gtmId: truthy(process.env.NEXT_PUBLIC_GTM_ID)
    ? (process.env.NEXT_PUBLIC_GTM_ID as string)
    : undefined,
  ga4Id: truthy(process.env.NEXT_PUBLIC_GA_ID)
    ? (process.env.NEXT_PUBLIC_GA_ID as string)
    : "G-DF1WH4P2FT",
  googleAdsId: truthy(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID)
    ? (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID as string)
    : undefined,
  googleAdsConversionLabel: truthy(
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL,
  )
    ? (process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL as string)
    : undefined,
  clarityProjectId: truthy(process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID)
    ? (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID as string)
    : undefined,
  debugMode: isDebug,
  enabled: explicitlyEnabled || isProd || isDebug,
} as const;

export function googleAdsConversionSendTo(): string | undefined {
  const { googleAdsId, googleAdsConversionLabel } = analyticsConfig;
  if (!googleAdsId || !googleAdsConversionLabel) return undefined;
  return `${googleAdsId}/${googleAdsConversionLabel}`;
}
