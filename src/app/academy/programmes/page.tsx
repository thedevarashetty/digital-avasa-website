import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, Container, JsonLd, Placeholder } from "@/components/ui";
import { AcademyCta, AcademyPageHero, PriceCard } from "@/components/academy";
import { programmes, upcomingProgrammes } from "@/content/academy";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Programmes — Digital Marketing Courses in Telugu",
  description: "Explore Digital Avasa Academy programmes: practical, live, Telugu-led digital marketing training with real projects and certificates.",
  path: "/academy/programmes",
  mode: "academy",
});

export default function ProgrammesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Programmes", path: "/academy/programmes" }])} />
      <AcademyPageHero eyebrow="Programmes" title="Practical programmes for real-world digital skills." telugu="ప్రాక్టికల్ స్కిల్స్. నిజమైన ఫలితాలు." intro="We start with one flagship programme and do it properly. More programmes will follow as the Academy grows.">
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Programmes" }]} />
      </AcademyPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            {programmes.map((p) => (
              <Link key={p.slug} href={p.href} data-reveal className="group block rounded-[2rem] bg-cloud p-8 ring-1 ring-line transition hover:bg-white hover:shadow-[0_30px_60px_-30px_rgb(15_27_61/0.35)] sm:p-10">
                <span className="rounded-full bg-orange px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy">Enrolling now</span>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight">{p.name}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted">{p.line}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-blue">View programme <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
            {upcomingProgrammes.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {upcomingProgrammes.map((u) => <Placeholder key={u.name} title={u.name} note={u.line} />)}
              </div>
            ) : (
              <Placeholder title="More programmes are planned" note="Future programmes will be announced here. Join the flagship programme or talk to an advisor to be the first to hear." />
            )}
          </div>
          <div className="lg:sticky lg:top-28 lg:col-span-5"><PriceCard compact /></div>
        </Container>
      </section>
      <AcademyCta />
    </>
  );
}
