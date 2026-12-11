"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, Loader2 } from "lucide-react";
import { profiles, schemas, summarise, type EnquiryType } from "@/lib/enquiry";
import { services } from "@/content/studio";
import { site, studioConfig, whatsappLink } from "@/config/site";
import { trackLead } from "@/lib/track";
import { WhatsAppGlyph } from "./Social";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "textarea" | "select" | "checkbox" | "hidden";
  options?: readonly string[];
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  half?: boolean;
  hint?: string;
};

const fieldSets: Record<Exclude<EnquiryType, "academy-curriculum">, Field[]> = {
  "studio-project": [
    { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
    { name: "business", label: "Business name", required: true, autoComplete: "organization", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "whatsapp", label: "WhatsApp number", type: "tel", required: true, autoComplete: "tel", placeholder: "10-digit mobile", half: true },
    { name: "service", label: "Service you need", type: "select", required: true, options: [...services.map((s) => s.name), "Not sure yet"] },
    { name: "website", label: "Website or social media link", placeholder: "yourbusiness.com or @yourbrand", hint: "Optional, but it helps us prepare." },
    { name: "description", label: "Tell us about your project", type: "textarea", required: true, placeholder: "What do you sell, who do you want to reach, and what would success look like?" },
    { name: "budget", label: "Approximate budget", type: "select", options: studioConfig.budgetOptions, hint: "Optional." },
  ],
  "academy-programme": [
    { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
    { name: "whatsapp", label: "WhatsApp number", type: "tel", required: true, autoComplete: "tel", placeholder: "10-digit mobile", half: true },
    { name: "email", label: "Email", type: "email", autoComplete: "email", hint: "Optional.", half: true },
    { name: "profile", label: "I am a…", type: "select", required: true, options: profiles, half: true },
    { name: "programme", label: "Programme", type: "hidden" },
    { name: "message", label: "Anything you'd like to ask?", type: "textarea", placeholder: "Your questions about the programme, timings or fees" },
  ],
  "academy-consultation": [
    { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
    { name: "whatsapp", label: "WhatsApp number", type: "tel", required: true, autoComplete: "tel", placeholder: "10-digit mobile", half: true },
    { name: "preferredTime", label: "Best time to call", placeholder: "e.g. weekdays after 6 pm", hint: "Optional." },
    { name: "question", label: "What would you like help with?", type: "textarea", placeholder: "Your background and what you want to achieve" },
  ],
  "academy-enrollment": [
    { name: "name", label: "Full name (as on certificate)", required: true, autoComplete: "name", half: true },
    { name: "whatsapp", label: "WhatsApp number", type: "tel", required: true, autoComplete: "tel", placeholder: "10-digit mobile", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "city", label: "City", autoComplete: "address-level2", hint: "Optional.", half: true },
    { name: "profile", label: "I am a…", type: "select", required: true, options: profiles },
    { name: "programme", label: "Programme", type: "hidden" },
    { name: "acknowledge", label: "I understand this is a skills programme and does not guarantee a job, placement or income.", type: "checkbox", required: true },
  ],
};

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string; fallback: boolean };

export function EnquiryForm({
  type,
  tone = "light",
  defaults = {},
  submitLabel = "Send enquiry",
  successTitle = "Thank you — we've received your enquiry.",
  successBody = "Our team will contact you on WhatsApp or email, usually within one working day.",
  whatsappMessage,
}: {
  type: Exclude<EnquiryType, "academy-curriculum">;
  tone?: "light" | "dark";
  defaults?: Record<string, string>;
  submitLabel?: string;
  successTitle?: string;
  successBody?: string;
  whatsappMessage: string;
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [lastSummary, setLastSummary] = useState("");
  const dark = tone === "dark";
  const fields = fieldSets[type];

  function collect() {
    const fd = new FormData(formRef.current!);
    const data: Record<string, string> = {};
    for (const f of fields) {
      const v = fd.get(f.name);
      data[f.name] = f.type === "checkbox" ? (v ? "yes" : "") : String(v ?? "");
    }
    data.company_website = String(fd.get("company_website") ?? "");
    return data;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const data = collect();
    const { company_website, ...clean } = data;
    const parsed = schemas[type].safeParse(clean);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      const first = fields.find((f) => errs[f.name]);
      if (first) (formRef.current?.elements.namedItem(first.name) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    const summary = summarise(type, parsed.data as Record<string, unknown>);
    setLastSummary(summary);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, data: { ...clean, company_website } }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        trackLead(type);
        return;
      }
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        setStatus({ kind: "idle" });
        return;
      }
      setStatus({
        kind: "error",
        fallback: true,
        message:
          res.status === 429
            ? "You've sent several enquiries in a short time. Please message us on WhatsApp instead."
            : "We couldn't send your enquiry online just now. Send it on WhatsApp instead — your details are already filled in.",
      });
    } catch {
      setStatus({ kind: "error", fallback: true, message: "You seem to be offline. Send your enquiry on WhatsApp instead — your details are already filled in." });
    }
  }

  const wa = whatsappLink(whatsappMessage);
  const waWithDetails = whatsappLink(lastSummary || whatsappMessage);

  if (status.kind === "success") {
    return (
      <div role="status" aria-live="polite" className={`rounded-3xl p-8 ${dark ? "bg-white/5 text-white ring-1 ring-white/10" : "bg-white text-navy ring-1 ring-line"}`}>
        <CircleCheck className="h-10 w-10 text-orange" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">{successTitle}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? "text-mist" : "text-muted"}`}>{successBody}</p>
        {wa && (
          <a href={waWithDetails} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-navy">
            <WhatsAppGlyph className="h-4 w-4" /> Want a faster reply? Message us on WhatsApp
          </a>
        )}
        <button type="button" onClick={() => { formRef.current?.reset(); setStatus({ kind: "idle" }); }} className={`mt-6 block text-sm font-semibold underline underline-offset-4 ${dark ? "text-mist" : "text-muted"}`}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputCls = `mt-2 block w-full rounded-xl px-4 py-3 text-base outline-none transition focus:ring-2 ${
    dark
      ? "bg-white/5 text-white ring-1 ring-white/15 placeholder:text-white/35 focus:ring-orange"
      : "bg-white text-navy ring-1 ring-line placeholder:text-navy/35 focus:ring-blue"
  }`;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2" aria-describedby={`${uid}-req`}>
      <p id={`${uid}-req`} className={`text-sm sm:col-span-2 ${dark ? "text-mist" : "text-muted"}`}>
        Fields marked <span className="text-orange">*</span> are required.
      </p>
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = errors[f.name];
        const describedBy = [err ? `${id}-err` : "", f.hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
        if (f.type === "hidden") return <input key={f.name} type="hidden" name={f.name} defaultValue={defaults[f.name] ?? ""} />;
        if (f.type === "checkbox")
          return (
            <div key={f.name} className="sm:col-span-2">
              <label htmlFor={id} className={`flex items-start gap-3 text-sm leading-relaxed ${dark ? "text-mist" : "text-muted"}`}>
                <input id={id} name={f.name} type="checkbox" value="yes" aria-invalid={!!err} aria-describedby={describedBy} className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-blue)]" />
                <span>
                  {f.label} {f.required && <span className="text-orange">*</span>}
                </span>
              </label>
              {err && <p id={`${id}-err`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-600"><CircleAlert className="h-4 w-4" />{err}</p>}
            </div>
          );
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={id} className={`text-sm font-semibold ${dark ? "text-white" : "text-navy"}`}>
              {f.label} {f.required && <span className="text-orange" aria-hidden="true">*</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} rows={4} placeholder={f.placeholder} required={f.required} aria-invalid={!!err} aria-describedby={describedBy} className={inputCls} defaultValue={defaults[f.name]} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} aria-invalid={!!err} aria-describedby={describedBy} className={`${inputCls} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`} defaultValue={defaults[f.name] ?? ""}
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${dark ? "%23ffffff" : "%230F1B3D"}' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")` }}>
                <option value="" disabled={f.required} className="text-navy">{f.required ? "Select an option" : "Prefer not to say"}</option>
                {f.options!.map((o) => (
                  <option key={o} value={o} className="text-navy">{o}</option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type === "tel" ? "tel" : f.type === "email" ? "email" : "text"}
                inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                required={f.required}
                aria-invalid={!!err}
                aria-describedby={describedBy}
                defaultValue={defaults[f.name]}
                className={inputCls}
              />
            )}
            {f.hint && !err && <p id={`${id}-hint`} className={`mt-1.5 text-xs ${dark ? "text-mist" : "text-muted"}`}>{f.hint}</p>}
            {err && <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-500"><CircleAlert className="h-4 w-4 shrink-0" />{err}</p>}
          </div>
        );
      })}

      {/* Honeypot — hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company website <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.kind === "error" && (
        <div role="alert" className={`sm:col-span-2 rounded-2xl p-4 text-sm ${dark ? "bg-orange/10 text-white" : "bg-orange-50 text-navy"}`}>
          <p className="flex items-start gap-2 font-medium"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />{status.message}</p>
          {status.fallback && waWithDetails && (
            <a href={waWithDetails} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 font-semibold text-navy">
              <WhatsAppGlyph className="h-4 w-4" /> Send on WhatsApp
            </a>
          )}
          {status.fallback && !waWithDetails && site.contact.email && (
            <a href={`mailto:${site.contact.email}?body=${encodeURIComponent(lastSummary)}`} className="mt-3 inline-block font-semibold underline">Email us instead</a>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status.kind === "sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-4 text-base font-semibold text-navy transition hover:bg-orange-600 disabled:opacity-70">
          {status.kind === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>{submitLabel} <ArrowRight className="h-4 w-4" /></>}
        </button>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 text-sm font-semibold ${dark ? "text-mist hover:text-white" : "text-muted hover:text-navy"}`}>
            <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> or chat on WhatsApp
          </a>
        )}
      </div>
      <p className={`text-xs sm:col-span-2 ${dark ? "text-white/40" : "text-navy/45"}`}>
        We'll only use your details to respond to this enquiry. No spam, ever. See our <a href="/privacy" className="underline">privacy policy</a>.
      </p>
    </form>
  );
}
