import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button, Container, Eyebrow, Faq, JsonLd, SectionHeading } from "@/components/ui";
import { CrossToAcademy, StudioCta } from "@/components/studio";
import { Icon } from "@/components/Icon";
import { Symbol } from "@/components/Logo";
import { caseStudies, growthSystem, industries, principles, problems, process, serviceCategories, services, studioFaqs } from "@/content/studio";
import { pageMeta, faqLd, orgId } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMeta({
  title: "Digital Marketing Agency in Hyderabad | Digital Avasa Studio",
  absoluteTitle: true,
  description:
    "Digital Avasa Studio helps businesses in Hyderabad, Telangana and Andhra Pradesh grow with Meta Ads, lead generation, social media, websites, WhatsApp marketing and automation.",
  path: "/studio",
  mode: "studio",
});

export default function StudioHome() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Digital Avasa Studio",
          url: `${site.url}/studio`,
          parentOrganization: { "@id": orgId },
          description: "Digital marketing and business growth services: Meta Ads, lead generation, social media, websites, SEO, WhatsApp marketing and automation.",
          address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
          areaServed: site.serviceAreas,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Digital marketing services",
            itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/studio/services/${s.slug}` } })),
          },
        }}
      />
      <JsonLd data={faqLd(studioFaqs)} />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="studio-grid absolute inset-0" />
        <div aria-hidden="true" className="absolute -left-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-blue/25 blur-[120px]" />
        <Container className="relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
          <div className="min-w-0 lg:col-span-7">
            <Eyebrow tone="orange">Digital Avasa Studio · Hyderabad</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.4rem]">
              Marketing that brings you <span className="relative whitespace-nowrap text-orange">customers</span>, not just likes.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist">
              We plan, build and run the digital engine behind your growth — Meta Ads, lead generation, content, websites and WhatsApp
              automation — and report on it in plain language.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/studio/contact">Let's Grow Your Business</Button>
              <Button href="/studio/services" variant="ghost-dark">Explore Our Services</Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist">
              {["Strategy-led", "Telugu & English creative", "You own every account", "Transparent reporting"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-orange" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Growth engine visual */}
          <div className="relative min-w-0 lg:col-span-5" aria-label="The Digital Avasa growth system: attract, capture, nurture, convert" role="img">
            <Symbol variant="reversed" className="absolute -right-6 -top-10 h-72 w-72 opacity-[0.06]" />
            <div className="relative space-y-3">
              {growthSystem.map((g, i) => (
                <div
                  key={g.stage}
                  className="cut relative flex items-center gap-5 bg-navy-800/90 p-5 ring-1 ring-white/10 backdrop-blur"
                  style={{ marginLeft: `${i * 6}%`, animation: `rise .8s ${0.15 + i * 0.12}s both cubic-bezier(.65,0,.35,1)` }}
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${i === 3 ? "bg-orange text-navy" : "bg-white/5 text-orange ring-1 ring-white/10"}`}>
                    <Icon name={g.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">0{i + 1}</p>
                    <p className="text-lg font-semibold">{g.stage}</p>
                    <p className="text-sm text-mist">{g.items.join(" · ")}</p>
                  </div>
                </div>
              ))}
              <div aria-hidden="true" className="absolute -left-3 bottom-8 top-8 w-px bg-gradient-to-b from-transparent via-orange to-transparent" />
            </div>
            <style>{`@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
          </div>
        </Container>
      </section>

      {/* ── POSITIONING ─────────────────────────────────── */}
      <section className="border-y border-white/10 bg-navy-900">
        <Container className="py-16 lg:py-20">
          <p data-reveal className="max-w-5xl text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.35rem] lg:leading-[1.25]">
            Digital Avasa Studio is a strategy-led growth team for businesses that want <span className="text-orange">measurable results</span>. We don't
            just run ads or post content — we build the whole system that turns attention into enquiries and enquiries into customers.
          </p>
        </Container>
      </section>

      {/* ── PROBLEMS ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading tone="dark" eyebrow="Problems we solve" title="Sound familiar?" intro="Most businesses we meet aren't short of effort. They're short of a system. These are the problems we fix most often." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((p) => (
              <div key={p.title} data-reveal className="bg-navy p-7 lg:p-8">
                <p className="text-lg font-semibold leading-snug text-white">{p.title}</p>
                <p className="mt-3 leading-relaxed text-mist">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SERVICES OVERVIEW (light) ───────────────────── */}
      <section className="bg-white py-20 text-navy lg:py-28">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="What we do" title="Five capabilities. One growth system." intro="Pick a single service, or let us connect them into one plan. Every capability is designed to work with the others." />
            <Button href="/studio/services" variant="outline" className="shrink-0 self-start lg:self-auto">All 15 services</Button>
          </div>
          <div className="mt-14 divide-y divide-line border-y border-line">
            {serviceCategories.map((c, ci) => {
              const list = services.filter((s) => s.category === c.id);
              return (
                <div key={c.id} data-reveal className="grid gap-6 py-8 lg:grid-cols-12 lg:items-center lg:py-10">
                  <div className="flex items-start gap-5 lg:col-span-5">
                    <span className="text-sm font-semibold tabular-nums text-navy/30">0{ci + 1}</span>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight">{c.name}</h3>
                      <p className="mt-1.5 text-muted">{c.line}</p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-2.5 lg:col-span-7 lg:justify-end">
                    {list.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/studio/services/${s.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-cloud px-4 py-2.5 text-[15px] font-medium ring-1 ring-line transition hover:bg-navy hover:text-white hover:ring-navy">
                          <Icon name={s.icon} className="h-4 w-4 text-blue transition group-hover:text-orange" />
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── INDUSTRIES ──────────────────────────────────── */}
      <section className="bg-cloud py-20 text-navy lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Industries we serve" title="Built for businesses like yours." intro="From real estate launches to local clinics and personal brands, across Telangana and Andhra Pradesh." />
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
            {industries.map((ind) => (
              <li key={ind.name} data-reveal className="cut cut-sm flex flex-col gap-6 bg-white p-5 ring-1 ring-line">
                <Icon name={ind.icon} className="h-6 w-6 text-blue" />
                <span className="text-[15px] font-semibold leading-snug">{ind.name}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── APPROACH + WORKFLOW ─────────────────────────── */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div aria-hidden="true" className="studio-grid absolute inset-0 opacity-70" />
        <Container className="relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading tone="dark" eyebrow="Our approach" title="Diagnose first. Then build. Then scale what works." intro="Every engagement follows the same disciplined workflow, so you always know what's happening, why, and what comes next." />
            <Button href="/studio/process" variant="ghost-dark" className="shrink-0 self-start lg:self-auto">See the full process</Button>
          </div>
          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
            {process.map((p, i) => (
              <li key={p.step} data-reveal className="relative lg:pr-6">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-full text-sm font-semibold ${i === 0 ? "bg-orange text-navy" : "bg-white/5 text-white ring-1 ring-white/15"}`}>{p.step}</span>
                  {i < process.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-white/15 lg:block" />}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-orange">{p.duration}</p>
                <p className="mt-3 text-sm leading-relaxed text-mist">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── WORK ────────────────────────────────────────── */}
      <section className="border-t border-white/10 bg-navy-900 py-20 lg:py-28">
        <Container>
          <SectionHeading tone="dark" eyebrow="Portfolio & case studies" title="Real work, published with permission." />
          {caseStudies.length ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {caseStudies.slice(0, 4).map((c) => (
                <Link key={c.slug} href="/studio/portfolio" className="cut cut-lg block bg-navy-800 p-8 ring-1 ring-white/10 transition hover:bg-navy-700">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">{c.industry}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{c.client}</h3>
                  <p className="mt-3 text-mist">{c.challenge}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div data-reveal className="cut cut-lg mt-12 grid gap-8 bg-navy-800 p-8 ring-1 ring-white/10 lg:grid-cols-12 lg:items-center lg:p-12">
              <div className="lg:col-span-8">
                <p className="text-2xl font-semibold leading-snug">Our first client case studies are being documented.</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-mist">
                  We only publish results that are real, verifiable and approved by the client — no borrowed screenshots or invented numbers. In the
                  meantime, we're happy to walk you through our approach and recent work on a call.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Button href="/studio/contact">Book a consultation</Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* ── WHY US ──────────────────────────────────────── */}
      <section className="bg-white py-20 text-navy lg:py-28">
        <Container>
          <SectionHeading eyebrow="Why Digital Avasa" title="A partner that's accountable to business results." />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} data-reveal className="border-t-2 border-navy pt-6">
                <span className="text-sm font-semibold tabular-nums text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CrossToAcademy />

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading tone="dark" eyebrow="FAQs" title="Questions businesses ask us." />
            <Link href="/studio/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-orange">
              Ask us something else <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Faq items={studioFaqs} tone="dark" />
          </div>
        </Container>
      </section>

      <StudioCta />
    </>
  );
}
