import { NextResponse } from "next/server";
import { enquiryLabels, enquiryTypes, schemas, summarise, type EnquiryType } from "@/lib/enquiry";
import { site } from "@/config/site";

/**
 * POST /api/enquiry
 * Validates an enquiry and delivers it to every channel that is configured:
 *   • ENQUIRY_WEBHOOK_URL  → JSON POST (Google Sheets via Apps Script, Zapier, Make, a CRM…)
 *   • RESEND_API_KEY + ENQUIRY_TO_EMAIL → notification email via Resend
 * If nothing is configured in production, it returns 503 so the visitor is
 * offered WhatsApp instead — an enquiry is never silently dropped.
 */

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(req: Request) {
  let body: { type?: string; data?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  const type = body.type as EnquiryType;
  if (!enquiryTypes.includes(type) || !body.data || typeof body.data !== "object") {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.data.company_website === "string" && body.data.company_website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  const parsed = schemas[type].safeParse(body.data);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      errors[k] ??= issue.message;
    }
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  const data = parsed.data as Record<string, unknown>;
  const lead = {
    type,
    label: enquiryLabels[type],
    mode: type.startsWith("studio") ? "studio" : "academy",
    data,
    page: req.headers.get("referer") ?? "",
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const tasks: Promise<Response>[] = [];

  if (webhook) {
    tasks.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.ENQUIRY_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify(lead),
      }),
    );
  }
  if (resendKey && to) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
          to: to.split(",").map((s) => s.trim()),
          reply_to: typeof data.email === "string" && data.email ? data.email : undefined,
          subject: `New ${enquiryLabels[type]} — ${String(data.name ?? "")}`,
          text: `${summarise(type, data)}\n\nPage: ${lead.page}\nReceived: ${lead.receivedAt}`,
        }),
      }),
    );
  }

  if (!tasks.length) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] (dev — no delivery channel configured)\n" + summarise(type, data));
      return NextResponse.json({ ok: true, delivered: "dev-log" });
    }
    console.error("[enquiry] No delivery channel configured. Set ENQUIRY_WEBHOOK_URL or RESEND_API_KEY + ENQUIRY_TO_EMAIL.");
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[enquiry] Delivery failed", results);
    return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
