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

    if (webhookUrl) {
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

      if (!response.ok) {
        // eslint-disable-next-line no-console
        console.error("Failed to forward lead to webhook:", response.status, response.statusText);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error processing lead submission:", error);
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
