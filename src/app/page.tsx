import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/ui";
import { Symbol } from "@/components/Logo";
import { pageMeta } from "@/lib/seo";
import { academyConfig, inr, site } from "@/config/site";

export const metadata = pageMeta({
  title: `${site.name} — Digital Marketing Studio & Telugu Digital Marketing Academy`,
  absoluteTitle: true,
  description:
    "Digital Avasa helps businesses grow digitally through Digital Avasa Studio, and helps people learn to grow businesses digitally through Digital Avasa Academy. Hyderabad, India.",
  path: "/",
});

export default function Gateway() {
  return (
    <main id="main" className="relative">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url }} />
      <h1 className="sr-only">Digital Avasa — Studio and Academy</h1>

      <div className="flex min-h-[calc(100dvh-4rem)] flex-col lg:min-h-[calc(100dvh-5rem)] lg:flex-row">
        {/* STUDIO */}
        <section aria-labelledby="g-studio" className="group relative flex flex-1 flex-col justify-end overflow-hidden bg-navy p-6 text-white transition-[flex-grow] duration-700 ease-[var(--ease-brand)] sm:p-10 lg:p-14 lg:hover:grow-[1.35]">
          <div aria-hidden="true" className="studio-grid absolute inset-0" />
          <Symbol variant="reversed" className="pointer-events-none absolute -right-20 -top-20 h-[28rem] w-[28rem] opacity-[0.06] transition duration-700 group-hover:rotate-6 group-hover:opacity-[0.1]" />
          <div className="relative pt-16 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange">Digital Avasa</p>
            <h2 id="g-studio" className="mt-3 text-6xl font-semibold tracking-tight sm:text-7xl lg:text-8xl">Studio</h2>
            <p className="mt-5 max-w-md text-2xl font-medium leading-snug">We help businesses grow.</p>
            <p className="mt-3 max-w-md text-mist">Meta Ads, lead generation, content, websites, SEO and WhatsApp automation for ambitious businesses.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/studio" className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-navy transition hover:bg-orange-600">
                Enter Studio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/studio/contact" className="inline-flex items-center rounded-full px-6 py-3.5 font-semibold ring-1 ring-white/25 transition hover:bg-white/10">
                Let's Grow Your Business
              </Link>
            </div>
          </div>
        </section>

        {/* ACADEMY */}
        <section aria-labelledby="g-academy" className="group relative flex flex-1 flex-col justify-end overflow-hidden bg-cloud p-6 text-navy transition-[flex-grow] duration-700 ease-[var(--ease-brand)] sm:p-10 lg:p-14 lg:hover:grow-[1.35]">
          <div aria-hidden="true" className="academy-dots absolute inset-0" />
          <Symbol className="pointer-events-none absolute -right-20 -top-20 h-[28rem] w-[28rem] opacity-[0.07] transition duration-700 group-hover:-rotate-6 group-hover:opacity-[0.12]" />
          <div className="relative pt-16 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue">Digital Avasa</p>
            <h2 id="g-academy" className="mt-3 text-6xl font-semibold tracking-tight sm:text-7xl lg:text-8xl">Academy</h2>
            <p className="mt-5 max-w-md text-2xl font-medium leading-snug">We help people develop the skills to grow.</p>
            <p lang="te" className="te mt-2 font-semibold text-blue">తెలుగులో ప్రాక్టికల్ డిజిటల్ మార్కెటింగ్.</p>
            <p className="mt-3 max-w-md text-muted">A live, Telugu-led digital marketing programme with real projects — starting from {inr(academyConfig.programme.price)}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/academy" className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700">
                Enter Academy <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/academy/programmes" className="inline-flex items-center rounded-full px-6 py-3.5 font-semibold ring-1 ring-navy/20 transition hover:bg-white">
                Explore Programmes
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Center seal */}
      <div className="pointer-events-none absolute left-1/2 top-[30%] z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <div className="grid h-36 w-36 place-items-center rounded-full bg-white shadow-[0_20px_60px_-20px_rgb(15_27_61/0.5)] ring-8 ring-white/40">
          <Symbol className="h-16 w-16" />
        </div>
      </div>

      <div className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p><span className="font-semibold text-navy">{site.tagline}</span> — {site.philosophy}</p>
          <p className="flex gap-5">
            <span>{site.endorsement}</span>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
