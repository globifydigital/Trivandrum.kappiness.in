import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/email";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import { leadSchema, type Lead } from "@/lib/lead";

export const maxDuration = 30;

const DELIVERY_TIMEOUT_MS = 10_000;

function pageFromReferer(request: Request) {
  const referer = request.headers.get("referer");
  if (!referer) return "";
  try {
    const url = new URL(referer);
    return url.pathname + url.search;
  } catch {
    return referer;
  }
}

/** Records the lead in the Google Sheet. Throws if it was not accepted. */
async function sendToWebhook(lead: Lead, signal: AbortSignal) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) throw new Error("LEAD_WEBHOOK_URL is not set");

  // Note: redirect: "follow" is required because Google Apps Script
  // responds with a 302 redirect after executing doPost(e).
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    redirect: "follow",
    cache: "no-store",
    signal,
  });
  const body = await response.text();

  // A script that isn't shared publicly answers 200 with a Google sign-in page.
  if (!response.ok || body.includes("accounts.google.com") || body.includes("Sign in")) {
    throw new Error(`Webhook rejected the lead (status ${response.status})`);
  }
}

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Answer bots with success so they don't retry without the hidden field.
  if (data && typeof data === "object" && (data as Record<string, unknown>)[HONEYPOT_FIELD]) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(data);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid form details" }, { status: 400 });
  }

  const istTime = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const lead: Lead = {
    ...parsed.data,
    page: parsed.data.page || pageFromReferer(request) || "/",
    formType: parsed.data.formType || "Inquiry Form",
    submittedAt: istTime,
    timestamp: istTime,
  };

  // Independent deliveries: the lead is safe as long as one of them succeeds.
  const results = await Promise.allSettled([
    sendLeadEmail(lead, AbortSignal.timeout(DELIVERY_TIMEOUT_MS)),
    sendToWebhook(lead, AbortSignal.timeout(DELIVERY_TIMEOUT_MS)),
  ]);
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      // eslint-disable-next-line no-console
      console.error(`Lead ${index === 0 ? "email" : "webhook"} failed:`, result.reason);
    }
  });

  if (results.every((result) => result.status === "rejected")) {
    return NextResponse.json({ ok: false, error: "Could not deliver lead" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
