import Link from "next/link";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { Button, Container, Eyebrow } from "./ui";
import { WhatsAppLink } from "./WhatsAppLink";
import { Symbol } from "./Logo";
import { academyConfig, inr } from "@/config/site";
import { modules, stages, type Stage } from "@/content/academy";

export function AcademyPageHero({ eyebrow, title, intro, telugu, children, actions }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; telugu?: string; children?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-cloud">
      <div aria-hidden="true" className="academy-dots absolute inset-0" />
      <Symbol className="pointer-events-none absolute -bottom-24 -right-16 h-[22rem] w-[22rem] opacity-[0.07]" />
      <Container className="relative pb-16 pt-12 lg:pb-20 lg:pt-16">
        {children}
        <Eyebrow className="mt-6">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">{title}</h1>
        {telugu && <p lang="te" className="te mt-4 text-lg font-semibold text-blue sm:text-xl">{telugu}</p>}
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
      </Container>
    </section>
  );
}

const programmeFeatures = [
  "Live, instructor-led classes in Telugu",
  `${modules.length} practical modules: Launch → Growth → Scale`,
  "Compulsory assignments with deadlines",
  "Weekly doubt-clearing sessions",
  "Private Telegram learning community",
  "24 months access to recordings & materials",
  "Project-based completion certificate",
  "Guidance for free Meta & Google Ads certifications",
];

export function PriceCard({ compact = false, showCta = true }: { compact?: boolean; showCta?: boolean }) {
  const p = academyConfig.programme;
  const saving = p.referencePrice > p.price ? Math.round((1 - p.price / p.referencePrice) * 100) : 0;
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-[0_30px_80px_-30px_rgb(15_27_61/0.6)] sm:p-9">
      <div aria-hidden="true" className="absolute -right-8 -top-8 h-40 w-24 rotate-45 bg-orange" />
      <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-orange">{p.priceLabel}</p>
      <p className="relative mt-2 pr-16 text-lg font-semibold">{p.name}</p>
      <div className="relative mt-6 flex flex-wrap items-end gap-x-4 gap-y-1">
        <span className="text-5xl font-semibold tracking-tight sm:text-6xl">{inr(p.price)}</span>
        {p.referencePrice > p.price && (
          <span className="pb-2 text-mist">
            {p.referencePriceLabel} <s className="decoration-orange decoration-2">{inr(p.referencePrice)}</s>
          </span>
        )}
      </div>
      {saving > 0 && <p className="relative mt-2 text-sm text-mist">You save {inr(p.referencePrice - p.price)} ({saving}%) at the launch price.</p>}
      <dl className="relative mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
          <dt className="text-mist">Duration</dt>
          <dd className="mt-0.5 font-semibold">{p.duration ?? "Announced soon"}</dd>
        </div>
        <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
          <dt className="text-mist">Next batch</dt>
          <dd className="mt-0.5 font-semibold">{p.nextBatch ?? "Announced soon"}</dd>
        </div>
      </dl>
      {!compact && (
        <ul className="relative mt-7 space-y-3">
          {programmeFeatures.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[15px]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue"><Check className="h-3 w-3" strokeWidth={3} /></span>
              {f}
            </li>
          ))}
        </ul>
      )}
      {showCta && (
        <div className="relative mt-8 flex flex-col gap-3">
          <Button href="/academy/enroll">Enroll now</Button>
          <WhatsAppLink message={academyConfig.advisorWhatsappMessage} source="price-card" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10">
            Talk to an Advisor
          </WhatsAppLink>
        </div>
      )}
      <p className="relative mt-5 text-xs leading-relaxed text-white/50">
        The launch fee applies to early batches only and may be revised for future batches. Prices in Indian rupees; the final fee and any applicable
        taxes are confirmed before payment.
      </p>
    </div>
  );
}

export function StagePath({ active }: { active?: Stage }) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {stages.map((s, i) => {
        const count = modules.filter((m) => m.stage === s.id).length;
        return (
          <li key={s.id} data-reveal className={`relative rounded-3xl p-7 ring-1 transition ${active === s.id ? "bg-blue text-white ring-blue" : "bg-white ring-line"}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${active === s.id ? "text-white/70" : "text-blue"}`}>Stage {i + 1}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${active === s.id ? "bg-white/15" : "bg-blue-50 text-blue"}`}>{count} modules</span>
            </div>
            <p className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-semibold tracking-tight">{s.name}</span>
              <span lang="te" className={`te text-base ${active === s.id ? "text-white/70" : "text-muted"}`}>{s.telugu}</span>
            </p>
            <p className={`mt-3 leading-relaxed ${active === s.id ? "text-white/85" : "text-muted"}`}>{s.line}</p>
            <p className={`mt-5 border-t pt-4 text-sm font-medium ${active === s.id ? "border-white/20" : "border-line"}`}>
              <span className={active === s.id ? "text-orange" : "text-blue"}>Outcome: </span>
              {s.outcome}
            </p>
            {i < 2 && (
              <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rotate-45 border-r-2 border-t-2 border-orange bg-cloud md:block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function AcademyCta({ title = "Start learning digital marketing the practical way.", body = "Join the next batch of the Practical Digital Marketing Programme, or talk to an advisor first — no pressure, just honest answers." }: { title?: string; body?: string }) {
  return (
    <section className="relative overflow-hidden bg-blue text-white">
      <div aria-hidden="true" className="academy-dots absolute inset-0 opacity-30 invert" />
      <Symbol variant="reversed" className="pointer-events-none absolute -right-10 -top-16 h-80 w-80 opacity-10" />
      <Container className="relative py-16 lg:py-24">
        <div className="max-w-2xl" data-reveal>
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">{title}</h2>
          <p lang="te" className="te mt-4 text-lg font-semibold text-white/85">మొదలుపెట్టడానికి ఇదే సరైన సమయం.</p>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/academy/enroll">Enroll now — {inr(academyConfig.programme.price)}</Button>
            <Button href="/academy/contact" variant="ghost-dark">Talk to an Advisor</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CrossToStudio() {
  return (
    <section className="bg-white">
      <Container className="py-12">
        <Link href="/studio" className="group flex flex-col gap-4 rounded-3xl bg-navy p-6 text-white transition hover:shadow-2xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <Eyebrow tone="orange">Digital Avasa Studio</Eyebrow>
            <p className="mt-3 text-xl font-semibold sm:text-2xl">Own a business and need it done for you?</p>
            <p className="mt-1 text-mist">Our Studio team runs Meta Ads, lead generation, websites and automation for businesses.</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-semibold text-navy">
            Visit the Studio <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Container>
    </section>
  );
}

/** Professional disclaimer: the syllabus can change. Shown wherever the curriculum is described. */
export function SyllabusNote({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Syllabus note" className={`flex gap-3 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-muted ${className}`}>
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
      <p>
        <span className="font-semibold text-navy">Syllabus note: </span>
        Digital marketing platforms and tools change frequently, so we review this curriculum regularly. Digital Avasa Academy reserves the right to
        update, add, remove or reorder modules, tools, schedules and batch details at any time, without prior notice, to keep the programme relevant.
        Features of third-party platforms such as Meta, Google and WhatsApp are controlled by those companies and may change independently.
      </p>
    </aside>
  );
}
