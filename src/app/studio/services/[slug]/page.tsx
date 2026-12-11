import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumbs, Container, Eyebrow, JsonLd } from "@/components/ui";
import { ServiceCard, StudioPageHero } from "@/components/studio";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { getService, process, serviceCategories, services } from "@/content/studio";
import { breadcrumbLd, orgId, pageMeta } from "@/lib/seo";
import { site, studioConfig } from "@/config/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, absoluteTitle: true, description: s.seoDescription, path: `/studio/services/${s.slug}`, mode: "studio" });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const cat = serviceCategories.find((c) => c.id === s.category)!;
  const related = s.related.map((r) => getService(r)).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.seoDescription,
          url: `${site.url}/studio/services/${s.slug}`,
          provider: { "@id": orgId },
          areaServed: site.serviceAreas,
        }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Studio", path: "/studio" }, { name: "Services", path: "/studio/services" }, { name: s.name, path: `/studio/services/${s.slug}` }])} />

      <StudioPageHero eyebrow={cat.name} title={s.name} intro={s.short}>
        <Breadcrumbs tone="dark" items={[{ label: "Studio", href: "/studio" }, { label: "Services", href: "/studio/services" }, { label: s.name }]} />
      </StudioPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal className="text-xl leading-relaxed text-white/90 sm:text-2xl sm:leading-relaxed">{s.intro}</p>

            <div data-reveal className="mt-14">
              <Eyebrow tone="orange">What you get</Eyebrow>
              <ul className="mt-6 grid gap-4 sm:grid-cols-1">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-4 text-lg">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-navy"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="mt-14 grid gap-8 sm:grid-cols-2">
              <div className="cut bg-navy-800 p-7 ring-1 ring-white/10">
                <h2 className="text-lg font-semibold">What's included</h2>
                <ul className="mt-4 space-y-3 text-mist">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-orange" />{d}</li>
                  ))}
                </ul>
              </div>
              <div className="cut bg-navy-800 p-7 ring-1 ring-white/10">
                <h2 className="text-lg font-semibold">Best for</h2>
                <ul className="mt-4 space-y-3 text-mist">
                  {s.bestFor.map((d) => (
                    <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-blue" />{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-reveal className="mt-14">
              <Eyebrow tone="orange">How we work</Eyebrow>
              <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                {process.slice(0, 6).map((p) => (
                  <li key={p.step} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <span className="text-xs font-semibold text-orange">{p.step}</span>
                    <p className="mt-1 font-semibold">{p.title}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="cut cut-lg bg-white p-7 text-navy sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue"><Icon name={s.icon} className="h-5 w-5" /></span>
                  <p className="text-lg font-semibold leading-tight">Enquire about {s.name}</p>
                </div>
                <p className="mt-3 text-sm text-muted">Share a few details and we'll come back with an honest recommendation.</p>
                <div className="mt-6">
                  <EnquiryForm type="studio-project" defaults={{ service: s.name }} submitLabel="Let's Grow Your Business" whatsappMessage={`${studioConfig.whatsappMessage} I'm interested in ${s.name}.`} />
                </div>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/10 bg-navy-900 py-16 lg:py-20">
          <Container>
            <h2 className="text-2xl font-semibold tracking-tight">Works well with</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <ServiceCard key={r.slug} s={r} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
