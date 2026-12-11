"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, CircleAlert, ClipboardList, Download, FileDown, Loader2, Lock, PackageCheck, Sparkles, Unlock, Wrench } from "lucide-react";
import { profiles, schemas } from "@/lib/enquiry";
import { trackLead } from "@/lib/track";

type Stage = "launch" | "growth" | "scale";
type StageInfo = { id: Stage; name: string; line: string; outcome: string };
type Teaser = { id: string; stage: Stage; title: string; promise: string };
type FullModule = { id: string; stage: Stage; title: string; promise: string; lessons: string[]; tools: string[]; assignment: string; deliverable: string };

const STORE = "da-curriculum-v2";

export function CurriculumGate({
  stages,
  teaser,
  counts,
  total,
}: {
  stages: StageInfo[];
  teaser: Teaser[];
  counts: Record<Stage, number>;
  total: number;
}) {
  const [full, setFull] = useState<FullModule[] | null>(null);
  const [guide, setGuide] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved && Array.isArray(saved.curriculum)) {
        setFull(saved.curriculum);
        const exp = Number(String(saved.guideToken || "").split(".")[0]);
        if (saved.guideToken && exp > Date.now()) setGuide(saved.guideToken);
      }
    } catch {}
  }, []);

  function onUnlocked(c: FullModule[], token: string | null) {
    setFull(c);
    setGuide(token);
    try {
      localStorage.setItem(STORE, JSON.stringify({ curriculum: c, guideToken: token, at: Date.now() }));
    } catch {}
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <div ref={topRef} className="scroll-mt-28">
      {full ? <Unlocked stages={stages} modules={full} guide={guide} /> : <Locked stages={stages} teaser={teaser} counts={counts} total={total} onUnlocked={onUnlocked} />}
    </div>
  );
}

/* ───────────── LOCKED ───────────── */

function Locked({ stages, teaser, counts, total, onUnlocked }: { stages: StageInfo[]; teaser: Teaser[]; counts: Record<Stage, number>; total: number; onUnlocked: (c: FullModule[], token: string | null) => void }) {
  let start = 0;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-12 lg:col-span-7">
        {stages.map((s, si) => {
          const first = start + 1;
          start += counts[s.id];
          const numbers = Array.from({ length: counts[s.id] }, (_, i) => first + i);
          const lockedCount = numbers.filter((n) => !teaser.some((t) => t.id === `m${n}`)).length;
          return (
            <section key={s.id} aria-labelledby={`stage-${s.id}`}>
              <div className="border-b border-line pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">Stage {si + 1} · Modules {String(first).padStart(2, "0")}–{String(start).padStart(2, "0")}</p>
                <h3 id={`stage-${s.id}`} className="mt-1 text-3xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-1 text-muted">{s.line}</p>
              </div>
              <ol className="mt-5 space-y-3">
                {numbers.map((n) => {
                  const t = teaser.find((x) => x.id === `m${n}`);
                  const num = String(n).padStart(2, "0");
                  if (t)
                    return (
                      <li key={n} className="flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-sm font-semibold text-white">{num}</span>
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-2 font-semibold">
                            {t.title}
                            <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-orange-600">Preview</span>
                          </p>
                          <p className="mt-1 text-[15px] text-muted">{t.promise}</p>
                        </div>
                      </li>
                    );
                  return (
                    <li key={n} className="flex items-center gap-4 rounded-2xl bg-cloud p-5 ring-1 ring-line">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-sm font-semibold text-navy/40 ring-1 ring-line">{num}</span>
                      <div aria-hidden="true" className="flex-1 space-y-2 blur-[3px] select-none">
                        <div className="h-3.5 rounded-full bg-navy/15" style={{ width: `${50 + ((n * 17) % 38)}%` }} />
                        <div className="h-3 rounded-full bg-navy/10" style={{ width: `${68 + ((n * 11) % 27)}%` }} />
                      </div>
                      <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-navy/45">
                        <Lock className="h-4 w-4 text-orange-600" /> <span className="hidden sm:inline">Locked</span>
                      </span>
                      <span className="sr-only">Module {num} — locked. Unlock the full curriculum to see it.</span>
                    </li>
                  );
                })}
              </ol>
              {lockedCount > 0 && (
                <p className="mt-3 text-sm font-medium text-muted">
                  {lockedCount} of {counts[s.id]} {s.name} modules are locked — unlock to see every lesson.
                </p>
              )}
            </section>
          );
        })}
      </div>

      <aside className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <UnlockCard total={total} onUnlocked={onUnlocked} />
        </div>
      </aside>
    </div>
  );
}

function UnlockCard({ total, onUnlocked }: { total: number; onUnlocked: (c: FullModule[], token: string | null) => void }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const fd = new FormData(formRef.current!);
    const data = { name: String(fd.get("name") ?? ""), whatsapp: String(fd.get("whatsapp") ?? ""), email: String(fd.get("email") ?? ""), profile: String(fd.get("profile") ?? "") };
    const parsed = schemas["academy-curriculum"].safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      const first = ["name", "whatsapp", "email", "profile"].find((k) => errs[k]);
      if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setState("sending");
    try {
      const res = await fetch("/api/curriculum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: { ...data, company_website: String(fd.get("company_website") ?? "") } }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && Array.isArray(json.curriculum)) {
        trackLead("academy-curriculum");
        onUnlocked(json.curriculum, typeof json.guideToken === "string" ? json.guideToken : null);
        return;
      }
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        setState("idle");
        return;
      }
      setState("error");
      setMessage(res.status === 429 ? "Too many attempts. Please wait a few minutes and try again." : "Something went wrong. Please try again in a moment.");
    } catch {
      setState("error");
      setMessage("You seem to be offline. Check your connection and try again.");
    }
  }

  const input = "mt-1.5 block w-full rounded-xl bg-white px-4 py-3 text-base text-navy outline-none ring-1 ring-white/20 placeholder:text-navy/35 focus:ring-2 focus:ring-orange";

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-[0_30px_80px_-30px_rgb(15_27_61/0.6)] sm:p-8">
      <div aria-hidden="true" className="absolute -right-10 -top-10 h-36 w-24 rotate-45 bg-orange" />
      <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-orange"><Unlock className="h-6 w-6" /></span>
      <h2 className="relative mt-5 pr-10 text-2xl font-semibold leading-tight">Unlock the full {total}-module curriculum</h2>
      <p className="relative mt-2 text-mist">Every lesson, tool, assignment and deliverable — instantly, free. Takes 20 seconds.</p>
      <p className="relative mt-4 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm ring-1 ring-white/10">
        <FileDown className="h-4 w-4 shrink-0 text-orange" /> Plus the downloadable programme guide (PDF) with course plans &amp; fees
      </p>

      <form ref={formRef} onSubmit={submit} noValidate className="relative mt-6 space-y-4">
        {[
          { n: "name", l: "Your name", t: "text", ac: "name" },
          { n: "whatsapp", l: "WhatsApp number", t: "tel", ac: "tel", ph: "10-digit mobile" },
          { n: "email", l: "Email", t: "email", ac: "email" },
        ].map((f) => (
          <div key={f.n}>
            <label htmlFor={`${uid}-${f.n}`} className="text-sm font-semibold">{f.l} <span className="text-orange" aria-hidden="true">*</span></label>
            <input id={`${uid}-${f.n}`} name={f.n} type={f.t} autoComplete={f.ac} placeholder={f.ph} required aria-invalid={!!errors[f.n]} aria-describedby={errors[f.n] ? `${uid}-${f.n}-e` : undefined} className={input} />
            {errors[f.n] && <p id={`${uid}-${f.n}-e`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-orange"><CircleAlert className="h-4 w-4" />{errors[f.n]}</p>}
          </div>
        ))}
        <div>
          <label htmlFor={`${uid}-profile`} className="text-sm font-semibold">I am a… <span className="text-orange" aria-hidden="true">*</span></label>
          <select id={`${uid}-profile`} name="profile" required defaultValue="" aria-invalid={!!errors.profile} className={input}>
            <option value="" disabled>Select an option</option>
            {profiles.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          {errors.profile && <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-orange"><CircleAlert className="h-4 w-4" />{errors.profile}</p>}
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </div>
        {state === "error" && <p role="alert" className="rounded-xl bg-orange/15 p-3 text-sm">{message}</p>}
        <button type="submit" disabled={state === "sending"} className="flex w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 text-base font-semibold text-navy transition hover:bg-orange-600 disabled:opacity-70">
          {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Unlocking…</> : <>Unlock the full curriculum <ArrowRight className="h-4 w-4" /></>}
        </button>
        <p className="text-xs leading-relaxed text-white/50">
          We'll share batch details on WhatsApp/email. No spam. See our <a href="/privacy" className="underline">privacy policy</a>.
        </p>
      </form>
    </div>
  );
}

/* ───────────── UNLOCKED ───────────── */

function Unlocked({ stages, modules, guide }: { stages: StageInfo[]; modules: FullModule[]; guide: string | null }) {
  return (
    <div>
      <div role="status" className="mb-6 flex items-center gap-3 rounded-2xl bg-blue-50 p-4 text-[15px] font-medium text-navy">
        <Sparkles className="h-5 w-5 shrink-0 text-blue" /> Full curriculum unlocked. Our team will share upcoming batch details with you shortly.
      </div>
      {guide && (
        <div className="mb-10 flex flex-col gap-4 overflow-hidden rounded-3xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange text-navy"><FileDown className="h-6 w-6" /></span>
            <div>
              <p className="text-xl font-semibold">Your programme guide is ready</p>
              <p className="mt-1 text-mist">Course plans &amp; fees, the full 20-module curriculum and how to enroll — 12-page PDF.</p>
            </div>
          </div>
          <a href={`/api/brochure?t=${encodeURIComponent(guide)}`} target="_blank" rel="noopener"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-navy transition hover:bg-orange-600">
            <Download className="h-4 w-4" /> Download PDF
          </a>
        </div>
      )}
      <nav aria-label="Stages" className="mb-8 flex flex-wrap gap-2">
        {stages.map((s, i) => (
          <a key={s.id} href={`#full-${s.id}`} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-navy/75 ring-1 ring-line hover:text-blue hover:ring-blue/40">
            <span className="text-blue">{i + 1}</span>{s.name}
          </a>
        ))}
      </nav>
      <div className="space-y-16">
        {stages.map((s, si) => (
          <section key={s.id} id={`full-${s.id}`} className="scroll-mt-28">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Stage {si + 1}</p>
                <h3 className="mt-2 text-4xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-3 text-lg text-muted">{s.line}</p>
                <p className="mt-5 rounded-2xl bg-blue-50 p-5 text-[15px] font-medium"><span className="font-semibold text-blue">Stage outcome: </span>{s.outcome}</p>
              </div>
              <ol className="space-y-4 lg:col-span-8">
                {modules.filter((m) => m.stage === s.id).map((m) => (
                  <li key={m.id} className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
                    <div className="flex items-start gap-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-base font-semibold text-white">{m.id.slice(1).padStart(2, "0")}</span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xl font-semibold">{m.title}</h4>
                        <p className="mt-1 font-medium text-blue">{m.promise}</p>
                        <ul className="mt-5 space-y-2.5">
                          {m.lessons.map((l) => <li key={l} className="flex gap-3 text-navy/80"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue" />{l}</li>)}
                        </ul>
                        <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
                          <Wrench className="h-4 w-4 text-navy/50" />
                          {m.tools.map((t) => <span key={t} className="rounded-full bg-cloud px-3 py-1 font-medium text-navy/80 ring-1 ring-line">{t}</span>)}
                        </p>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          <p className="flex gap-3 rounded-2xl bg-orange-50 p-4 text-[15px]"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" /><span><span className="font-semibold">Assignment: </span>{m.assignment}</span></p>
                          <p className="flex gap-3 rounded-2xl bg-blue-50 p-4 text-[15px]"><PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue" /><span><span className="font-semibold">You walk away with: </span>{m.deliverable}</span></p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
