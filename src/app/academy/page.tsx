import Link from "next/link";
import { ArrowRight, Check, Lock, PlayCircle } from "lucide-react";
import { Button, Container, Eyebrow, Faq, JsonLd, SectionHeading } from "@/components/ui";
import { AcademyCta, CrossToStudio, PriceCard, StagePath } from "@/components/academy";
import { Icon } from "@/components/Icon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { academyFaqs, audiences, curriculumHighlights, curriculumTeaser, learningExperience, methodology, moduleCount, skills, stageModuleCounts, stages, whyLearn } from "@/content/academy";
import { courseLd } from "@/lib/course";
import { faqLd, pageMeta } from "@/lib/seo";
import { academyConfig, inr } from "@/config/site";

export const metadata = pageMeta({
  title: "Digital Marketing Course in Telugu | Digital Avasa Academy",
  absoluteTitle: true,
  description:
    "Learn digital marketing in Telugu with live classes, real projects and deadlines: Meta Ads, Facebook & Instagram ads, lead generation, WhatsApp marketing, funnels and freelancing.",
  path: "/academy",
  mode: "academy",
});

export default function AcademyHome() {
  const p = academyConfig.programme;
  return (
    <>
      <JsonLd data={courseLd()} />
      <JsonLd data={faqLd(academyFaqs.slice(0, 6))} />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-cloud">
        <div aria-hidden="true" className="academy-dots absolute inset-0" />
        <div aria-hidden="true" className="absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-blue/10 blur-3xl" />
        <Container className="relative grid items-center gap-14 pb-20 pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-16">
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-line">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange" /></span>
              Digital Avasa Academy · Telugu-first
            </p>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.1rem]">
              Learn digital marketing in Telugu. <span className="text-blue">Do it for real.</span>
            </h1>
            <p lang="te" className="te mt-5 text-xl font-semibold text-navy/80 sm:text-2xl">తెలుగులో నేర్చుకోండి. నిజమైన ప్రాజెక్టులతో ఎదగండి.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              A live, instructor-led programme that bridges the gap between theory and real work — Meta Ads, lead generation, WhatsApp marketing,
              funnels and finding your first clients.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/academy/programmes" variant="blue">Explore Programmes</Button>
              <Button href="/academy/contact" variant="outline">Talk to an Advisor</Button>
            </div>
            <ul className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-navy/80 sm:grid-cols-3">
              {["Live classes", "Real projects", "Weekly doubt sessions", "Telegram community", "24-month access", "Project certificate"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-blue" strokeWidth={2.5} aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>

          {/* Programme pass */}
          <div className="relative min-w-0 lg:col-span-5">
            <div className="pass-float relative z-10 rotate-[1.5deg] rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-40px_rgb(15_27_61/0.45)] ring-1 ring-line sm:p-8">
              <div aria-hidden="true" className="pass-shine" />
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue">Flagship programme</span>
                <PlayCircle className="spin-slow h-6 w-6 text-orange" aria-hidden="true" />
              </div>
              <p className="mt-5 text-2xl font-semibold leading-tight">{p.name}</p>
              <p className="mt-1 text-sm text-muted">{p.language}</p>
              <ol className="relative mt-7 space-y-3">
                <span aria-hidden="true" className="pass-rail" />
                {stages.map((s, i) => (
                  <li key={s.id} className="pass-stage flex items-center gap-4 rounded-2xl bg-cloud p-4" style={{ ["--i" as string]: i }}>
                    <span className={`pass-badge grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-semibold ${i === 0 ? "bg-blue text-white" : i === 1 ? "bg-navy text-white" : "bg-orange text-navy"}`}>{i + 1}</span>
                    <div className="min-w-0">
                      <p className="font-semibold">{s.name} <span lang="te" className="te text-sm font-normal text-muted">· {s.telugu}</span></p>
                      <p className="truncate text-sm text-muted">{stageModuleCounts[s.id]} modules · {s.line}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-7 flex items-end justify-between border-t border-dashed border-line pt-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{p.priceLabel}</p>
                  <p className="text-3xl font-semibold tracking-tight">{inr(p.price)}<span className="pulse-plus text-orange">+</span></p>
                </div>
                <Link href="/academy/enroll" className="inline-flex items-center gap-1.5 rounded-full bg-orange px-4 py-2.5 text-sm font-semibold text-navy">Enroll <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
            <div aria-hidden="true" className="diamond-bob absolute -bottom-6 -left-6 z-0 h-24 w-24 rotate-45 rounded-xl bg-orange/90" />
          </div>
        </Container>
      </section>

      {/* ── WHY LEARN ───────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Why learn with Digital Avasa" title="Most courses teach you about marketing. We make you do it." intro="Watching videos doesn't make you a marketer. Running campaigns, missing a target, fixing it and trying again does. Our programme is built around that." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyLearn.map((w, i) => (
              <div key={w.title} data-reveal className="rounded-3xl bg-cloud p-7">
                <span className={`grid h-11 w-11 place-items-center rounded-2xl text-lg font-semibold ${["bg-blue text-white", "bg-orange text-navy", "bg-navy text-white", "bg-white text-blue ring-1 ring-line"][i]}`}>{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── WHO SHOULD LEARN ────────────────────────────── */}
      <section className="bg-navy py-20 text-white lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading tone="dark" eyebrow="Who it's for" title="Built for people who want real skills." intro="No marketing background needed. Just commitment to show up, do the work and meet the deadlines." />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {audiences.map((a) => (
              <li key={a.title} data-reveal className="flex gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue text-white"><Icon name={a.icon} className="h-5 w-5" /></span>
                <div>
                  <p className="font-semibold">{a.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{a.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── FLAGSHIP + SKILLS ───────────────────────────── */}
      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Flagship programme" title={p.name} intro="A fixed-duration, live programme covering the full journey: running campaigns, generating leads, automating follow-up, building your brand and winning clients." />
            <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-muted">Skills you'll develop</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => <li key={s} className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue">{s}</li>)}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/academy/digital-marketing" variant="blue">View programme details</Button>
              <Button href="/academy/digital-marketing/curriculum" variant="outline">Full curriculum</Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: String(moduleCount), v: "practical modules" },
                { k: "3", v: "stages: Launch, Growth, Scale" },
                { k: "24", v: "months of learning access" },
                { k: "Weekly", v: "doubt-clearing sessions" },
              ].map((x, i) => (
                <div key={x.v} data-reveal className={`rounded-3xl p-7 ${i === 0 ? "bg-blue text-white" : i === 3 ? "bg-orange text-navy" : "bg-cloud"}`}>
                  <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{x.k}</p>
                  <p className={`mt-2 text-sm font-medium ${i === 0 ? "text-white/80" : i === 3 ? "text-navy/80" : "text-muted"}`}>{x.v}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── LAUNCH → GROWTH → SCALE + CURRICULUM PREVIEW ── */}
      <section className="relative bg-cloud py-20 lg:py-28">
        <div aria-hidden="true" className="academy-dots absolute inset-0 opacity-60" />
        <Container className="relative">
          <SectionHeading align="center" eyebrow="Programme structure" title={<>Launch <span className="text-orange">→</span> Growth <span className="text-orange">→</span> Scale</>} intro="Three stages, each with a clear outcome. You finish every stage able to do something you couldn't do before." />
          <div className="mt-14"><StagePath /></div>

          <div className="mt-16 overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
            <div className="grid lg:grid-cols-12">
              <div className="p-6 sm:p-10 lg:col-span-7">
                <Eyebrow>Inside the curriculum</Eyebrow>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Built for how marketing works in 2026</h3>
                <ul className="mt-6 space-y-4">
                  {curriculumHighlights.slice(0, 4).map((h) => (
                    <li key={h.title} className="flex gap-3">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-blue" strokeWidth={2.5} />
                      <span><span className="font-semibold">{h.title}.</span> <span className="text-muted">{h.body}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-navy p-6 text-white sm:p-10 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Preview modules</p>
                <ol className="mt-4 space-y-3">
                  {curriculumTeaser.slice(0, 4).map((t) => (
                    <li key={t.id} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <p className="font-semibold">{t.title}</p>
                      <p className="mt-0.5 text-sm text-mist">{t.promise}</p>
                    </li>
                  ))}
                  <li className="flex items-center gap-2 rounded-2xl border border-dashed border-white/20 p-4 text-sm text-mist">
                    <Lock className="h-4 w-4 text-orange" /> + {moduleCount - 4} more modules in the full curriculum
                  </li>
                </ol>
                <Link href="/academy/digital-marketing/curriculum#unlock" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-navy">
                  Unlock the full curriculum <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <p className="border-t border-line px-6 py-4 text-xs leading-relaxed text-muted sm:px-10">The syllabus is reviewed regularly and may be updated at any time to keep pace with platform and industry changes.</p>
          </div>
        </Container>
      </section>

      {/* ── METHODOLOGY ─────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Learning methodology" title="Learn → Do → Review → Build. Every single week." />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((m, i) => (
              <li key={m.title} data-reveal className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white">
                <span aria-hidden="true" className="absolute -right-4 -top-6 text-[7rem] font-semibold leading-none text-white/5">{i + 1}</span>
                <p className="text-2xl font-semibold text-orange">{m.title}</p>
                <p className="mt-3 text-mist">{m.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── PRACTICAL LEARNING EXPERIENCE ──────────────── */}
      <section className="bg-cloud py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="The learning experience" title="Structured like a real job. Supported like a classroom." />
            <Button href="/academy/learning-experience" variant="outline" className="shrink-0 self-start lg:self-auto">How learning works</Button>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningExperience.map((l) => (
              <div key={l.title} data-reveal className="rounded-3xl bg-white p-6 ring-1 ring-line">
                <Icon name={l.icon} className="h-6 w-6 text-blue" />
                <p className="mt-5 font-semibold leading-snug">{l.title}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── PRICING ─────────────────────────────────────── */}
      <section id="pricing" className="scroll-mt-24 py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Programme fee" title="One fee. Everything included." intro="Live classes, materials, assignments, doubt-clearing sessions, community access and your certificate — no hidden extras." />
            <ul className="mt-8 space-y-3 text-muted">
              <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-blue" />Secure payment link shared by our team after your seat is confirmed.</li>
              <li className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-blue" />Questions about the fee or payment options? Our advisors will help.</li>
            </ul>
            <WhatsAppLink message={academyConfig.advisorWhatsappMessage} source="academy-pricing" className="mt-8 inline-flex items-center gap-2 font-semibold text-blue">
              Ask an advisor on WhatsApp
            </WhatsAppLink>
          </div>
          <div className="lg:col-span-6"><PriceCard /></div>
        </Container>
      </section>

      <CrossToStudio />

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="bg-cloud py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title="Questions learners ask us." />
            <Link href="/academy/faq" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue">All FAQs <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="lg:col-span-8"><Faq items={academyFaqs.slice(0, 6)} /></div>
        </Container>
      </section>

      <AcademyCta />
    </>
  );
}
