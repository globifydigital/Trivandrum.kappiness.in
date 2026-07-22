import {
  analyticsConfig,
  googleAdsConversionSendTo,
} from "@/config/analytics";

export type EventName =
  | "hero_cta_click"
  | "book_consultation_click"
  | "whatsapp_click"
  | "issue_card_click"
  | "psychologist_card_click"
  | "testimonial_click"
  | "featured_media_click"
  | "phone_click"
  | "form_submit"
  | "booking_success"
  | "chat_widget_loaded"
  | "chat_widget_opened"
  | "chat_widget_started";

export type EventLocation =
  | "header"
  | "hero"
  | "sticky_mobile"
  | "footer"
  | "services"
  | "psychologists"
  | "testimonials"
  | "faq"
  | "why_kappiness"
  | "media_recognition"
  | "issues"
  | "global_cta"
  | "booking_form"
  | "how_it_works";

export type EventParams = {
  location?: EventLocation;
  cta_label?: string;
  cta_type?: "phone" | "whatsapp" | "book" | "form" | "external";
  destination?: string;
  card_id?: string;
  card_index?: number;
  section?: string;
  value?: number;
  currency?: string;
  transaction_id?: string;
  [key: string]: unknown;
};

export type ConversionPII = {
  email?: string;
  phone?: string;
  first_name?: string;
  last_name?: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

const DEDUPE_WINDOW_MS = 300;
const seenAt = new Map<string, number>();

function shouldSkip(key: string): boolean {
  const now =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  const last = seenAt.get(key);
  if (last !== undefined && now - last < DEDUPE_WINDOW_MS) return true;
  seenAt.set(key, now);
  return false;
}

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

function reportToClarity(event: EventName, params: EventParams) {
  if (typeof window === "undefined") return;
  const clarity = window.clarity;
  if (typeof clarity !== "function") return;
  try {
    clarity("event", event);
    if (params.location) clarity("set", "location", params.location);
    if (params.cta_label) clarity("set", "cta_label", params.cta_label);
  } catch {
    // Clarity is best-effort — never block user flow
  }
}

export function track(event: EventName, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  if (!analyticsConfig.enabled) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.debug("[analytics:disabled]", event, params);
    }
    return;
  }

  const dedupeKey = `${event}::${params.location ?? "_"}::${params.cta_label ?? "_"}::${params.destination ?? "_"}::${params.card_id ?? "_"}`;
  if (shouldSkip(dedupeKey)) return;

  pushDataLayer({
    event,
    ...params,
    _ts: Date.now(),
  });

  // Call gtag directly if standalone GA4 is loaded (no GTM configured)
  const hasGTM = Boolean(analyticsConfig.gtmId);
  if (!hasGTM && typeof window.gtag === "function" && analyticsConfig.ga4Id) {
    window.gtag("event", event, {
      ...params,
      send_to: analyticsConfig.ga4Id,
    });
  }

  reportToClarity(event, params);
}

async function sha256(input: string): Promise<string> {
  const clean = input.trim().toLowerCase();
  if (!clean) return "";
  if (
    typeof window === "undefined" ||
    !window.crypto?.subtle ||
    typeof TextEncoder === "undefined"
  ) {
    return "";
  }
  const buf = new TextEncoder().encode(clean);
  const digest = await window.crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.length === 10) return `+91${digits}`;
  return `+${digits}`;
}

async function hashPII(pii: ConversionPII) {
  const out: Record<string, string> = {};
  if (pii.email) {
    const h = await sha256(pii.email);
    if (h) out.sha256_email_address = h;
  }
  if (pii.phone) {
    const h = await sha256(normalizePhone(pii.phone));
    if (h) out.sha256_phone_number = h;
  }
  if (pii.first_name) {
    const h = await sha256(pii.first_name);
    if (h) out.sha256_first_name = h;
  }
  if (pii.last_name) {
    const h = await sha256(pii.last_name);
    if (h) out.sha256_last_name = h;
  }
  return out;
}

export async function trackConversion(
  event: "booking_success",
  params: EventParams & ConversionPII = {},
): Promise<void> {
  if (typeof window === "undefined") return;
  const { email, phone, first_name, last_name, ...rest } = params;
  const enhanced = await hashPII({ email, phone, first_name, last_name });
  const hasPII = Object.keys(enhanced).length > 0;

  if (!analyticsConfig.enabled) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.debug("[analytics:disabled] conversion", event, rest);
    }
    return;
  }

  const dedupeKey = `${event}::${rest.transaction_id ?? Date.now()}`;
  if (shouldSkip(dedupeKey)) return;

  pushDataLayer({
    event,
    ...rest,
    ...(hasPII ? { user_data: enhanced } : {}),
    _ts: Date.now(),
  });

  const sendTo = googleAdsConversionSendTo();
  if (typeof window.gtag === "function" && sendTo) {
    if (hasPII) {
      window.gtag("set", "user_data", enhanced);
    }
    window.gtag("event", "conversion", {
      send_to: sendTo,
      value: rest.value,
      currency: rest.currency ?? "INR",
      transaction_id: rest.transaction_id,
    });
  }

  // Also send to GA4 direct if GTM is not configured
  const hasGTM = Boolean(analyticsConfig.gtmId);
  if (!hasGTM && typeof window.gtag === "function" && analyticsConfig.ga4Id) {
    window.gtag("event", event, {
      ...rest,
      send_to: analyticsConfig.ga4Id,
    });
  }

  reportToClarity(event, rest);
}

export function trackPageView(url: string): void {
  if (typeof window === "undefined") return;
  if (!analyticsConfig.enabled) return;
  pushDataLayer({ event: "page_view", page_path: url, _ts: Date.now() });
  if (typeof window.gtag === "function" && analyticsConfig.ga4Id) {
    window.gtag("event", "page_view", {
      page_path: url,
      send_to: analyticsConfig.ga4Id,
    });
  }
}
