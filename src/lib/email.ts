import { Resend } from "resend";
import { z } from "zod";
import { siteConfig } from "@/config/site";
import { PLACEHOLDER_EMAIL, type Lead } from "@/lib/lead";

const LABELS: Record<string, string> = {
  // Booking form services, including the landing pages' defaults
  individual: "Individual Therapy",
  couple: "Couple Counselling",
  child: "Child & Teen Psychology",
  family: "Family Therapy",
  premarital: "Premarital Counselling",
  "not-sure": "Not sure - needs guidance",
  general: "Not specified",
  sleep: "Sleep Therapy",
  ocd: "OCD Counselling",
  grief: "Grief & Trauma Therapy",
  stress: "Workplace Stress Counselling",
  // Contact form topics
  anxiety: "Anxiety & Stress",
  depression: "Depression & Low Mood",
  relationship: "Relationship Counselling",
  "personal-growth": "Personal Development",
  other: "Other Support",
  // Time slots
  morning: "Morning Slot",
  afternoon: "Afternoon Slot",
  evening: "Evening Slot",
};

function label(value: string | undefined) {
  if (!value) return undefined;
  return Object.hasOwn(LABELS, value) ? LABELS[value] : value;
}

/** Tells apart leads from the Kappiness sites that share an inbox. */
const SITE_LABEL = "Trivandrum";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toTelNumber(phone: string) {
  return `+91${phone.replace(/\D/g, "").slice(-10)}`;
}

export function buildLeadEmail(lead: Lead) {
  const email = lead.email && lead.email !== PLACEHOLDER_EMAIL ? lead.email : undefined;
  const isBooking = Boolean(lead.preferredTime);

  const rows: Array<{ label: string; value: string | undefined; href?: string }> = [
    { label: "Site", value: SITE_LABEL },
    { label: "Name", value: lead.name },
    { label: "Phone", value: lead.phone, href: `tel:${toTelNumber(lead.phone)}` },
    { label: "Email", value: email },
    { label: isBooking ? "Service" : "Topic", value: label(lead.service || lead.topic) },
    { label: "Preferred time", value: label(lead.preferredTime) },
    // The booking form's message only repeats the preferred time.
    { label: "Message", value: isBooking ? undefined : lead.message },
    { label: "Page", value: lead.page },
    { label: "Submitted", value: `${lead.submittedAt} IST` },
  ];
  const filled = rows.flatMap((row) => (row.value ? [{ ...row, value: row.value }] : []));

  const htmlRows = filled
    .map(({ label: heading, value, href }) => {
      const safe = escapeHtml(value).replace(/\n/g, "<br>");
      const content = href ? `<a href="${escapeHtml(href)}" style="color:#4a6b41">${safe}</a>` : safe;
      return `<tr><td style="padding:10px 16px 10px 0;color:#6b7280;vertical-align:top;white-space:nowrap">${heading}</td><td style="padding:10px 0;color:#1f2937;word-break:break-word">${content}</td></tr>`;
    })
    .join("");

  return {
    // No service or topic here: subjects show in phone notifications.
    subject: `[${SITE_LABEL}] New ${lead.formType} lead: ${lead.name}`,
    replyTo: email && z.string().email().safeParse(email).success ? email : undefined,
    text: filled.map(({ label: heading, value }) => `${heading}: ${value}`).join("\n"),
    html: `<!doctype html><html><body style="margin:0;padding:24px;background:#f7f5f0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5"><div style="max-width:560px;margin:0 auto;padding:24px;background:#ffffff;border-radius:12px"><h1 style="margin:0 0 12px;font-size:20px;color:#1f2937">${SITE_LABEL}: new ${escapeHtml(lead.formType)} lead</h1><table role="presentation" style="width:100%;border-collapse:collapse">${htmlRows}</table><p style="margin:16px 0 0;font-size:12px;color:#6b7280">Sent from ${escapeHtml(siteConfig.url)}</p></div></body></html>`,
  };
}

/** Emails the lead to the clinic. Throws if it could not be sent. */
export async function sendLeadEmail(lead: Lead, signal: AbortSignal) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_EMAIL_FROM;
  const to = (process.env.LEAD_EMAIL_TO ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  if (!apiKey || !from || to.length === 0) {
    throw new Error("RESEND_API_KEY, LEAD_EMAIL_FROM and LEAD_EMAIL_TO must all be set");
  }

  const { error } = await new Resend(apiKey).emails.send(
    { from, to, ...buildLeadEmail(lead) },
    { signal },
  );
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}
