import { NextResponse } from "next/server";
import { enquiryTypes, schemas, type EnquiryType } from "@/lib/enquiry";
import { deliverLead, rateLimited } from "@/lib/deliver";

/**
 * POST /api/enquiry — validates an enquiry and delivers it (see src/lib/deliver.ts).
 * If no channel is configured in production it returns 503, so the visitor is
 * offered WhatsApp instead and the enquiry is never silently dropped.
 */
export async function POST(req: Request) {
  let body: { type?: string; data?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  const type = body.type as EnquiryType;
  if (!enquiryTypes.includes(type) || type === "academy-curriculum" || !body.data || typeof body.data !== "object") {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  if (typeof body.data.company_website === "string" && body.data.company_website.length > 0) {
    return NextResponse.json({ ok: true });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });

  const parsed = schemas[type].safeParse(body.data);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }
  const result = await deliverLead(type, parsed.data as Record<string, unknown>, req.headers.get("referer") ?? "");
  if (result === "delivered" || result === "dev-log") return NextResponse.json({ ok: true, delivered: result });
  if (result === "not-configured") return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
}
