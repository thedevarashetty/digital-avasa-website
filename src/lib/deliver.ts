import "server-only";
import { enquiryLabels, summarise, type EnquiryType } from "./enquiry";
import { site } from "@/config/site";

export type DeliveryResult = "delivered" | "dev-log" | "not-configured" | "failed";

/** Sends a validated lead to every configured channel (webhook and/or Resend email). */
export async function deliverLead(type: EnquiryType, data: Record<string, unknown>, page: string): Promise<DeliveryResult> {
  const lead = {
    type,
    label: enquiryLabels[type],
    mode: type.startsWith("studio") ? "studio" : "academy",
    data,
    page,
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
      console.info("[lead] (dev — no delivery channel configured)\n" + summarise(type, data));
      return "dev-log";
    }
    console.error("[lead] No delivery channel configured. Set ENQUIRY_WEBHOOK_URL or RESEND_API_KEY + ENQUIRY_TO_EMAIL.");
    return "not-configured";
  }
  const results = await Promise.allSettled(tasks);
  const ok = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!ok) console.error("[lead] Delivery failed", results);
  return ok ? "delivered" : "failed";
}

const hits = new Map<string, number[]>();
export function rateLimited(ip: string, max = 8) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > max;
}
