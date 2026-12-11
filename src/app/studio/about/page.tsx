import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs, Container, Eyebrow, JsonLd, SectionHeading } from "@/components/ui";
import { StudioCta, StudioPageHero } from "@/components/studio";
import { principles } from "@/content/studio";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMeta({
  title: "About Digital Avasa Studio",
  description: "Digital Avasa Studio is the marketing and growth division of Digital Avasa, a Hyderabad-based digital company helping businesses grow online.",
  path: "/studio/about",
  mode: "studio",
});

export default function StudioAbout() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Studio", path: "/studio" }, { name: "About", path: "/studio/about" }])} />
      <StudioPageHero eyebrow="About Studio" title={<>We help businesses <span className="text-orange">grow digitally</span>.</>} intro={site.philosophy}>
        <Breadcrumbs tone="dark" items={[{ label: "Studio", href: "/studio" }, { label: "About" }]} />
      </StudioPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="orange">Why we exist</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Good businesses deserve marketing that actually works.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-mist lg:col-span-7">
            <p>
              Across Hyderabad, Telangana and Andhra Pradesh, we see excellent businesses held back by marketing that's either missing, scattered or
              measured by the wrong things. Posts without a plan. Ads without tracking. Leads without follow-up.
            </p>
            <p>
              Digital Avasa Studio exists to fix that. We bring strategy, creative, advertising, web and automation together under one roof, so your
              marketing works as one system — and you can see exactly what it's delivering.
            </p>
            <p>
              We're part of <strong className="text-white">Digital Avasa</strong>, which also runs{" "}
              <Link href="/academy" className="text-orange underline-offset-4 hover:underline">Digital Avasa Academy</Link>. The same people who build
              campaigns for businesses teach those skills to the next generation of marketers — which keeps our work sharp and our teaching practical.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 text-navy lg:py-24">
        <Container>
          <SectionHeading eyebrow="What we stand for" title="Six commitments to every client." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} data-reveal className="bg-white p-7">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <div data-reveal className="cut cut-lg bg-navy-800 p-8 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">One brand, two sides</p>
            <h2 className="mt-3 text-2xl font-semibold">Studio and Academy</h2>
            <p className="mt-3 text-mist">Studio grows businesses. Academy teaches people the skills to grow businesses. Together they make Digital Avasa one connected digital ecosystem.</p>
            <Link href="/academy/about" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-orange">About the Academy <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div data-reveal className="cut cut-lg bg-navy-800 p-8 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Our family</p>
            <h2 className="mt-3 text-2xl font-semibold">{site.endorsement}</h2>
            <p className="mt-3 text-mist">Digital Avasa is part of HireVista Careers, which focuses on careers and placements for Telugu-speaking talent.</p>
            {site.parent.url && <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-orange">Visit HireVista Careers <ArrowUpRight className="h-4 w-4" /></a>}
          </div>
        </Container>
      </section>

      <StudioCta />
    </>
  );
}
