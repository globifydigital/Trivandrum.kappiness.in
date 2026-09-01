import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;

    // Extract referrer page URL if not explicitly provided by the client
    const referer = request.headers.get("referer") || "";
    let pagePath = data.page || data.pageUrl || "";
    if (!pagePath && referer) {
      try {
        const parsedUrl = new URL(referer);
        pagePath = parsedUrl.pathname + parsedUrl.search;
      } catch {
        pagePath = referer;
      }
    }

    // Format IST timestamp for the sheet
    const now = new Date();
    const istTime = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const enrichedLead = {
      ...data,
      page: pagePath || "/",
      formType: data.formType || "Inquiry Form",
      submittedAt: istTime,
      timestamp: istTime,
    };

    if (!webhookUrl) {
      // eslint-disable-next-line no-console
      console.error(
        "CRITICAL ERROR: LEAD_WEBHOOK_URL environment variable is missing on this server! " +
        "Please add LEAD_WEBHOOK_URL in your hosting dashboard (e.g. Vercel > Settings > Environment Variables)."
      );
      return NextResponse.json(
        { ok: false, error: "Lead webhook destination is not configured on server" },
        { status: 500 }
      );
    }

    // Note: redirect: "follow" is required because Google Apps Script
    // responds with a 302 redirect after executing doPost(e).
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(enrichedLead),
      redirect: "follow",
      cache: "no-store",
    });

    const responseText = await response.text();

    if (!response.ok || responseText.includes("accounts.google.com") || responseText.includes("Sign in")) {
      // eslint-disable-next-line no-console
      console.error(
        "Webhook submission warning. Status:",
        response.status,
        "Response preview:",
        responseText.slice(0, 300)
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error processing lead submission:", error);
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
