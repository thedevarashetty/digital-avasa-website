import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button, Container, Eyebrow } from "./ui";
import { WhatsAppLink } from "./WhatsAppLink";
import { Icon } from "./Icon";
import { Symbol } from "./Logo";
import { studioConfig } from "@/config/site";
import type { Service } from "@/content/studio";

export function StudioPageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="studio-grid absolute inset-0" />
      <Symbol variant="reversed" className="pointer-events-none absolute -right-24 -top-10 h-[26rem] w-[26rem] opacity-[0.05]" />
      <Container className="relative pb-16 pt-14 lg:pb-24 lg:pt-20">
        {children}
        <Eyebrow tone="orange" className="mt-6">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p>}
      </Container>
    </section>
  );
}

export function ServiceCard({ s, index }: { s: Service; index?: number }) {
  return (
    <Link
      href={`/studio/services/${s.slug}`}
      className="cut group relative flex h-full flex-col bg-navy-800 p-6 ring-1 ring-white/10 transition hover:bg-navy-700"
    >
      <span aria-hidden="true" className="absolute right-0 top-0 h-[22px] w-[22px] bg-orange/0 transition group-hover:bg-orange" style={{ clipPath: "polygon(0 0,100% 100%,100% 0)" }} />
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-orange ring-1 ring-white/10">
          <Icon name={s.icon} className="h-5 w-5" />
        </span>
        {index !== undefined && <span className="text-xs font-semibold tabular-nums text-white/30">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white">{s.name}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mist">{s.short}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function StudioCta({ title = "Let's grow your business.", body = "Tell us where you are and where you want to be. We'll come back with an honest view of what will move the needle — and what won't." }: { title?: string; body?: string }) {
  return (
    <section className="relative overflow-hidden bg-blue">
      <div aria-hidden="true" className="absolute -right-10 top-0 h-full w-1/3 -skew-x-[45deg] bg-orange/90" />
      <div aria-hidden="true" className="absolute -right-10 top-0 h-full w-1/3 translate-x-[-3.5rem] -skew-x-[45deg] bg-white/10" />
      <Container className="relative py-16 lg:py-24">
        <div className="max-w-2xl" data-reveal>
          <Eyebrow tone="mist" className="!text-white/80">Start a project</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/studio/contact" variant="secondary">Let's Grow Your Business</Button>
            <WhatsAppLink message={studioConfig.whatsappMessage} source="studio-cta" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10">
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CrossToAcademy() {
  return (
    <section className="bg-navy">
      <Container className="py-12">
        <Link href="/academy" className="group flex flex-col gap-4 rounded-3xl bg-white p-6 text-navy transition hover:shadow-2xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <Eyebrow>Digital Avasa Academy</Eyebrow>
            <p className="mt-3 text-xl font-semibold sm:text-2xl">Want your team — or yourself — to learn these skills?</p>
            <p className="mt-1 text-muted">Practical, Telugu-led training in Meta Ads, lead generation and WhatsApp marketing.</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white">
            Explore the Academy <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Container>
    </section>
  );
}
