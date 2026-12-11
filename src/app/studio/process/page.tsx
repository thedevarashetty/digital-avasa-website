import { Breadcrumbs, Container, Eyebrow, JsonLd, SectionHeading } from "@/components/ui";
import { StudioCta, StudioPageHero } from "@/components/studio";
import { Icon } from "@/components/Icon";
import { engagementModels, process } from "@/content/studio";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Approach & Process",
  description: "How Digital Avasa Studio works: discover, diagnose, plan, build, launch and scale — with weekly updates and transparent monthly reporting.",
  path: "/studio/process",
  mode: "studio",
});

const cadence = [
  { title: "Weekly", body: "A short update on what ran, what we learned and what we're changing next." },
  { title: "Monthly", body: "A plain-language report: spend, enquiries, cost per lead and what to do next month." },
  { title: "Quarterly", body: "A strategy review: what to scale, what to stop and where the next growth will come from." },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Studio", path: "/studio" }, { name: "Our approach", path: "/studio/process" }])} />
      <StudioPageHero
        eyebrow="Our approach"
        title={<>A clear process. <span className="text-orange">No black boxes.</span></>}
        intro="You'll always know what we're doing, why we're doing it, and how it's performing. Here's exactly how a Digital Avasa engagement runs."
      >
        <Breadcrumbs tone="dark" items={[{ label: "Studio", href: "/studio" }, { label: "Our approach" }]} />
      </StudioPageHero>

      <section className="py-16 lg:py-24">
        <Container>
          <ol className="relative space-y-6 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-px before:bg-gradient-to-b before:from-orange before:via-white/20 before:to-transparent lg:before:left-[35px]">
            {process.map((p) => (
              <li key={p.step} data-reveal className="relative grid gap-5 pl-20 lg:grid-cols-12 lg:pl-28">
                <span className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-2xl bg-navy-800 text-lg font-semibold text-orange ring-1 ring-white/15 lg:h-[72px] lg:w-[72px] lg:text-xl">{p.step}</span>
                <div className="lg:col-span-4">
                  <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">{p.title}</h2>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-orange">{p.duration}</p>
                </div>
                <p className="text-lg leading-relaxed text-mist lg:col-span-8">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white py-16 text-navy lg:py-24">
        <Container>
          <SectionHeading eyebrow="Ways to work together" title="Choose the engagement that fits your stage." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {engagementModels.map((m) => (
              <div key={m.title} data-reveal className="cut flex flex-col bg-cloud p-7 ring-1 ring-line">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-orange"><Icon name={m.icon} className="h-5 w-5" /></span>
                <h3 className="mt-6 text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{m.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">Pricing depends on scope. You'll receive a written proposal after the consultation — no surprises later.</p>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="orange">Communication</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">You'll never have to chase us for an update.</h2>
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {cadence.map((c) => (
              <div key={c.title} data-reveal className="flex gap-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <span className="w-24 shrink-0 font-semibold text-orange">{c.title}</span>
                <p className="text-mist">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <StudioCta />
    </>
  );
}
