import { CheckCircle2, ClipboardList } from "lucide-react";
import { Breadcrumbs, Button, Container, JsonLd } from "@/components/ui";
import { AcademyCta, AcademyPageHero, SyllabusNote } from "@/components/academy";
import { modules, stages } from "@/content/academy";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Detailed Curriculum — Digital Marketing Programme",
  description: "Module-by-module curriculum of the Digital Avasa practical digital marketing programme: what you'll learn and the assignment you'll complete in each module.",
  path: "/academy/digital-marketing/curriculum",
  mode: "academy",
});

export default function CurriculumPage() {
  let n = 0;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Digital Marketing Programme", path: "/academy/digital-marketing" }, { name: "Curriculum", path: "/academy/digital-marketing/curriculum" }])} />
      <AcademyPageHero eyebrow="Detailed curriculum" title={`${modules.length} modules. ${modules.length} things you'll actually do.`} telugu="ప్రతి మాడ్యూల్‌కి ఒక ప్రాక్టికల్ అసైన్‌మెంట్." intro="Every module combines live teaching with a compulsory practical assignment and a deadline. Here's exactly what's covered."
        actions={<><Button href="/academy/enroll">Enroll now</Button><Button href="/academy/contact" variant="outline">Talk to an Advisor</Button></>}>
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Digital Marketing", href: "/academy/digital-marketing" }, { label: "Curriculum" }]} />
      </AcademyPageHero>

      <nav aria-label="Stages" className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur lg:top-20">
        <Container>
          <ul className="flex gap-2 py-3">
            {stages.map((s, i) => (
              <li key={s.id}><a href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-navy/75 ring-1 ring-line hover:text-blue hover:ring-blue/40"><span className="text-blue">{i + 1}</span>{s.name}</a></li>
            ))}
          </ul>
        </Container>
      </nav>

      {stages.map((s, si) => (
        <section key={s.id} id={s.id} className={`scroll-mt-36 py-16 lg:py-20 ${si % 2 ? "bg-cloud" : ""}`}>
          <Container className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-40">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue">Stage {si + 1}</p>
                <h2 className="mt-2 flex items-baseline gap-3 text-4xl font-semibold tracking-tight">{s.name}<span lang="te" className="te text-xl font-normal text-muted">{s.telugu}</span></h2>
                <p className="mt-4 text-lg text-muted">{s.line}</p>
                <p className="mt-6 rounded-2xl bg-blue-50 p-5 text-[15px] font-medium text-navy"><span className="font-semibold text-blue">Stage outcome: </span>{s.outcome}</p>
              </div>
            </div>
            <ol className="space-y-4 lg:col-span-8">
              {modules.filter((m) => m.stage === s.id).map((m) => {
                n++;
                return (
                  <li key={m.id} data-reveal className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
                    <div className="flex items-start gap-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-base font-semibold text-white">{String(n).padStart(2, "0")}</span>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold">{m.title}</h3>
                        <ul className="mt-4 space-y-2">
                          {m.learn.map((l) => <li key={l} className="flex gap-3 text-muted"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue" />{l}</li>)}
                        </ul>
                        <p className="mt-5 flex gap-3 rounded-2xl bg-orange-50 p-4 text-[15px]"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" /><span><span className="font-semibold">Assignment: </span>{m.practice}</span></p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Container>
        </section>
      ))}
      <section className="pb-16">
        <Container><SyllabusNote /></Container>
      </section>
      <AcademyCta />
    </>
  );
}
