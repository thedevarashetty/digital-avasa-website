import { NextResponse } from "next/server";
import { schemas } from "@/lib/enquiry";
import { deliverLead, rateLimited } from "@/lib/deliver";
import { fullCurriculum } from "@/content/curriculum";
import { issueToken } from "@/lib/token";

/**
 * POST /api/curriculum — the curriculum unlock.
 * Validates the visitor's details, records the lead, and only then returns the
 * full module-by-module curriculum. The detailed curriculum is never in the page HTML.
 */
export async function POST(req: Request) {
  let body: { data?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  const data = body.data ?? {};
  if (typeof data.company_website === "string" && data.company_website.length > 0) {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip, 12)) return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });

  const parsed = schemas["academy-curriculum"].safeParse(data);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  // Record the lead. The visitor still gets the curriculum if delivery has a hiccup,
  // so a temporary outage never blocks a genuine learner (failures are logged in Vercel).
  const delivered = await deliverLead("academy-curriculum", parsed.data as Record<string, unknown>, req.headers.get("referer") ?? "");

  return NextResponse.json(
    { ok: true, delivered, curriculum: fullCurriculum, guideToken: issueToken() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
