import { Breadcrumbs, Container, JsonLd } from "@/components/ui";
import { ServiceCard, StudioCta, StudioPageHero } from "@/components/studio";
import { Icon } from "@/components/Icon";
import { serviceCategories, services } from "@/content/studio";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Digital Marketing Services for Businesses",
  description:
    "Meta Ads, lead generation, social media management, content, websites, SEO, personal branding, WhatsApp marketing and automation — organised into one growth system.",
  path: "/studio/services",
  mode: "studio",
});

export default function ServicesPage() {
  let n = 0;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Studio", path: "/studio" }, { name: "Services", path: "/studio/services" }])} />
      <StudioPageHero
        eyebrow="Services"
        title={<>Everything your business needs to <span className="text-orange">grow online</span>.</>}
        intro="Fifteen services in five connected capabilities. Start with the one you need most — we'll show you how it fits into the bigger picture."
      >
        <Breadcrumbs tone="dark" items={[{ label: "Studio", href: "/studio" }, { label: "Services" }]} />
      </StudioPageHero>

      <nav aria-label="Service categories" className="sticky top-16 z-30 border-b border-white/10 bg-navy/95 backdrop-blur lg:top-20">
        <Container>
          <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 py-3 text-sm [scrollbar-width:none]">
            {serviceCategories.map((c) => (
              <li key={c.id} className="shrink-0">
                <a href={`#${c.id}`} className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium text-white/75 transition hover:bg-white/10 hover:text-white">
                  <Icon name={c.icon} className="h-4 w-4 text-orange" /> {c.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {serviceCategories.map((c, ci) => (
        <section key={c.id} id={c.id} className={`scroll-mt-36 py-16 lg:py-20 ${ci % 2 ? "bg-navy-900" : ""}`}>
          <Container>
            <div data-reveal className="flex items-start gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-orange text-navy">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">{c.name}</h2>
                <p className="mt-2 max-w-2xl text-mist">{c.line}</p>
              </div>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.filter((s) => s.category === c.id).map((s) => (
                <div key={s.slug} data-reveal>
                  <ServiceCard s={s} index={n++} />
                </div>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <StudioCta title="Not sure which service you need?" body="Most businesses aren't. Tell us your goal, and we'll recommend the smallest set of services that can get you there." />
    </>
  );
}
