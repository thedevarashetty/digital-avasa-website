import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs, Button, Container, Eyebrow, Faq, JsonLd, SectionHeading } from "@/components/ui";
import { AcademyCta, AcademyPageHero, PriceCard, StagePath, SyllabusNote } from "@/components/academy";
import { Icon } from "@/components/Icon";
import { academyFaqs, audiences, curriculumTeaser, learningExperience, moduleCount, skills, stageModuleCounts, stages } from "@/content/academy";
import { courseLd } from "@/lib/course";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { academyConfig } from "@/config/site";

export const metadata = pageMeta({
  title: "Meta Ads & Digital Marketing Programme in Telugu | Digital Avasa",
  absoluteTitle: true,
  description:
    "Live Telugu-led digital marketing programme: Meta Ads, Facebook & Instagram ads, lead generation, WhatsApp marketing & automation, funnels, email, personal branding and freelancing.",
  path: "/academy/digital-marketing",
  mode: "academy",
});

export default function DigitalMarketingProgramme() {
  const p = academyConfig.programme;
  const facts = [
    { k: "Format", v: "Live, instructor-led online classes" },
    { k: "Language", v: p.language },
    { k: "Duration", v: p.duration ?? "Announced soon" },
    { k: "Next batch", v: p.nextBatch ?? "Announced soon" },
    { k: "Class timings", v: p.classTimings ?? "Shared on enquiry" },
    { k: "Access", v: `${p.accessMonths} months to recordings & materials` },
    { k: "Certificate", v: "Project-based completion certificate" },
  ];
  return (
    <>
      <JsonLd data={courseLd()} />
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Programmes", path: "/academy/programmes" }, { name: p.name, path: "/academy/digital-marketing" }])} />
      <AcademyPageHero eyebrow="Flagship programme" title={p.name} telugu="తెలుగులో డిజిటల్ మార్కెటింగ్ — ప్రాక్టికల్‌గా." intro="Learn to plan and run Meta Ads, generate and qualify leads, automate WhatsApp follow-up, build funnels and win your first clients — through live classes, deadlines and real projects."
        actions={<><Button href="/academy/enroll">Enroll now</Button><Button href="/academy/contact" variant="outline">Talk to an Advisor</Button></>}>
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Programmes", href: "/academy/programmes" }, { label: "Digital Marketing" }]} />
      </AcademyPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>At a glance</Eyebrow>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-3 gap-4 py-4">
                  <dt className="text-muted">{f.k}</dt>
                  <dd className="col-span-2 font-semibold">{f.v}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-14 text-2xl font-semibold tracking-tight">By the end, you'll be able to:</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {skills.map((s) => (
                <li key={s} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>{s}</li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5"><div className="lg:sticky lg:top-28"><PriceCard /></div></aside>
        </Container>
      </section>

      <section className="bg-cloud py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="Structure" title={`Three stages. ${moduleCount} modules.`} />
          <div className="mt-12"><StagePath /></div>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {stages.map((s) => (
              <div key={s.id} className="rounded-3xl bg-white p-6 ring-1 ring-line">
                <p className="font-semibold text-blue">{s.name}</p>
                <ol className="mt-3 space-y-2">
                  {curriculumTeaser.filter((m) => m.stage === s.id).map((m) => <li key={m.id} className="text-[15px]">{m.title}</li>)}
                  <li className="text-[15px] text-muted">+ {stageModuleCounts[s.id] - curriculumTeaser.filter((m) => m.stage === s.id).length} more in the full curriculum</li>
                </ol>
              </div>
            ))}
          </div>
          <SyllabusNote className="mt-10" />
          <div className="mt-10 text-center"><Button href="/academy/digital-marketing/curriculum#unlock" variant="blue">Unlock the full curriculum</Button></div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="How you'll learn" title="Everything is designed to make you finish." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {learningExperience.map((l) => (
              <div key={l.title} data-reveal className="rounded-3xl bg-cloud p-6">
                <Icon name={l.icon} className="h-6 w-6 text-blue" />
                <p className="mt-4 font-semibold">{l.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{l.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading tone="dark" eyebrow="Is this for you?" title="Who should join" /></div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {audiences.map((a) => (
              <li key={a.title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"><p className="font-semibold">{a.title}</p><p className="mt-1 text-sm text-mist">{a.body}</p></li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title="Before you enroll" />
            <Link href="/academy/faq" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue">All FAQs <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="lg:col-span-8"><Faq items={academyFaqs.slice(0, 7)} /></div>
        </Container>
      </section>
      <AcademyCta />
    </>
  );
}
