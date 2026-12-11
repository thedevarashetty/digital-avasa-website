import Image from "next/image";
import { Breadcrumbs, Button, Container, JsonLd, Placeholder } from "@/components/ui";
import { StudioCta, StudioPageHero } from "@/components/studio";
import { caseStudies } from "@/content/studio";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Portfolio & Case Studies",
  description: "Client work and case studies from Digital Avasa Studio — published only with real results and client permission.",
  path: "/studio/portfolio",
  mode: "studio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Studio", path: "/studio" }, { name: "Portfolio", path: "/studio/portfolio" }])} />
      <StudioPageHero eyebrow="Portfolio & case studies" title="Work we're proud to put our name on." intro="Every case study here is real, approved by the client, and reports actual numbers. We'd rather show less than show something we can't stand behind.">
        <Breadcrumbs tone="dark" items={[{ label: "Studio", href: "/studio" }, { label: "Portfolio" }]} />
      </StudioPageHero>

      <section className="py-16 lg:py-24">
        <Container>
          {caseStudies.length ? (
            <div className="grid gap-8">
              {caseStudies.map((c) => (
                <article key={c.slug} id={c.slug} data-reveal className="cut cut-lg grid gap-8 bg-navy-800 p-8 ring-1 ring-white/10 lg:grid-cols-12 lg:p-12">
                  {c.image && (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-5">
                      <Image src={c.image} alt={`${c.client} project`} fill className="object-cover" sizes="(min-width:1024px) 40vw, 100vw" />
                    </div>
                  )}
                  <div className={c.image ? "lg:col-span-7" : "lg:col-span-12"}>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">{c.industry} · {c.services.join(", ")}</p>
                    <h2 className="mt-3 text-3xl font-semibold">{c.client}</h2>
                    <dl className="mt-6 space-y-4 text-mist">
                      <div><dt className="font-semibold text-white">Challenge</dt><dd className="mt-1">{c.challenge}</dd></div>
                      <div><dt className="font-semibold text-white">Approach</dt><dd className="mt-1">{c.approach}</dd></div>
                    </dl>
                    {c.results.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-3">
                        {c.results.map((r) => <li key={r} className="rounded-full bg-orange px-4 py-2 text-sm font-semibold text-navy">{r}</li>)}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              <div data-reveal className="lg:col-span-6">
                <h2 className="text-3xl font-semibold tracking-tight">Case studies are on their way.</h2>
                <p className="mt-4 text-lg leading-relaxed text-mist">
                  Digital Avasa Studio is a new studio, and we're documenting our first projects properly — with the client's approval and real
                  numbers. We won't fill this page with mock-ups or borrowed results.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-mist">On a consultation call, we're glad to walk you through relevant work and how we'd approach your project.</p>
                <div className="mt-8"><Button href="/studio/contact">Book a consultation</Button></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <Placeholder tone="dark" title="Case study" note="Real client, challenge, approach and verified results." />
                <Placeholder tone="dark" title="Case study" note="Published only with client permission." />
                <Placeholder tone="dark" title="Brand & web project" note="Identity and website work, shown with the client's approval." />
                <Placeholder tone="dark" title="Campaign snapshot" note="Ad creative and results from a live campaign." />
              </div>
            </div>
          )}
        </Container>
      </section>

      <StudioCta title="Could your business be our next case study?" />
    </>
  );
}
