import { Check, PackageCheck } from "lucide-react";
import { Breadcrumbs, Button, Container, Eyebrow, JsonLd } from "@/components/ui";
import { AcademyCta, AcademyPageHero, SyllabusNote } from "@/components/academy";
import { CurriculumGate } from "@/components/CurriculumGate";
import { curriculumHighlights, curriculumTeaser, moduleCount, stageModuleCounts, stages, walkAwayWith } from "@/content/academy";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Curriculum — 2026 Digital Marketing Programme (Meta Ads, AI, WhatsApp, Google Ads)",
  description:
    "A 20-module practical curriculum built for 2026: AI marketing, Meta Advantage+ campaigns, WhatsApp automation, Google AI Max, local SEO & AI search, funnels, analytics and freelancing.",
  path: "/academy/digital-marketing/curriculum",
  mode: "academy",
});

export default function CurriculumPage() {
  const stageInfo = stages.map(({ id, name, line, outcome }) => ({ id, name, line, outcome }));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Digital Marketing Programme", path: "/academy/digital-marketing" }, { name: "Curriculum", path: "/academy/digital-marketing/curriculum" }])} />
      <AcademyPageHero
        eyebrow="The curriculum"
        title={<>The 2026 marketing playbook — <span className="text-blue">{moduleCount} modules</span> of skills you'll use from week one.</>}
        intro="Most courses still teach how ads worked years ago. Meta, Google and WhatsApp have all changed how they work since then. This curriculum is built around how marketing actually works now — with a real assignment and a portfolio deliverable in every module."
        actions={<><Button href="#unlock">Unlock the full curriculum</Button><Button href="/academy/contact" variant="outline">Talk to an Advisor</Button></>}
      >
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Digital Marketing", href: "/academy/digital-marketing" }, { label: "Curriculum" }]} />
      </AcademyPageHero>

      {/* Why it's different */}
      <section className="py-16 lg:py-20">
        <Container>
          <Eyebrow>Why this curriculum is different</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">What you'd otherwise piece together from a hundred YouTube videos — in one structured, up-to-date path.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {curriculumHighlights.map((h, i) => (
              <div key={h.title} data-reveal className={`rounded-3xl p-6 ${i === 0 ? "bg-navy text-white" : "bg-cloud"}`}>
                <p className={`text-lg font-semibold ${i === 0 ? "text-orange" : ""}`}>{h.title}</p>
                <p className={`mt-2 leading-relaxed ${i === 0 ? "text-mist" : "text-muted"}`}>{h.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Gate */}
      <section id="unlock" className="scroll-mt-24 bg-cloud py-16 lg:py-24">
        <Container>
          <div className="mb-10 max-w-3xl">
            <Eyebrow>Module by module</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Launch → Growth → Scale</h2>
            <p className="mt-3 text-lg text-muted">A preview of what's inside. Unlock the full curriculum to see every lesson, tool, assignment and deliverable.</p>
          </div>
          <CurriculumGate stages={stageInfo} teaser={curriculumTeaser} counts={stageModuleCounts} total={moduleCount} />
        </Container>
      </section>

      {/* Walk away with */}
      <section className="py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Eyebrow>What you walk away with</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{moduleCount} portfolio deliverables. Proof, not just a certificate.</h2>
            <p className="mt-4 text-lg text-muted">Every module ends with something you build and keep — the kind of work clients and employers actually ask to see.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {walkAwayWith.map((w) => (
              <li key={w} data-reveal className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue" /> <span className="font-medium">{w}</span>
              </li>
            ))}
            <li className="flex items-start gap-3 rounded-2xl bg-orange-50 p-4 sm:col-span-2">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" /> <span className="font-medium">…and more in every module.</span>
            </li>
          </ul>
        </Container>
      </section>

      <section className="pb-16">
        <Container><SyllabusNote /></Container>
      </section>
      <AcademyCta showTelugu={false} />
    </>
  );
}
