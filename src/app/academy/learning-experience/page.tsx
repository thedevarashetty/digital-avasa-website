import { Breadcrumbs, Container, JsonLd, SectionHeading } from "@/components/ui";
import { AcademyCta, AcademyPageHero } from "@/components/academy";
import { Icon } from "@/components/Icon";
import { learningExperience, methodology } from "@/content/academy";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Learning Experience — Live Classes & Projects",
  description: "How learning works at Digital Avasa Academy: Telugu-led live classes, English materials, compulsory assignments, weekly doubt sessions, Telegram community and 24-month access.",
  path: "/academy/learning-experience",
  mode: "academy",
});

const week = [
  { d: "Live class", b: "A new concept, taught live in Telugu with real examples." },
  { d: "Assignment", b: "A practical task released with a clear deadline." },
  { d: "Community", b: "Questions and resources in the Telegram group, all week." },
  { d: "Doubt session", b: "A weekly live session to solve problems and review work." },
  { d: "Submit", b: "Hand in your work before the deadline. It counts towards your certificate." },
];

export default function LearningExperiencePage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Learning experience", path: "/academy/learning-experience" }])} />
      <AcademyPageHero eyebrow="Learning experience" title="Structured like a real job. Supported like a classroom." telugu="నేర్చుకోండి. చేయండి. ఎదగండి." intro="We combine live teaching, deadlines and community support so you don't just start the programme — you finish it, with work to show.">
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Learning experience" }]} />
      </AcademyPageHero>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="A typical week" title="Here's what a week in the programme looks like." />
          <ol className="mt-12 grid gap-3 md:grid-cols-5">
            {week.map((w, i) => (
              <li key={w.d} data-reveal className={`rounded-3xl p-6 ${i === 4 ? "bg-orange text-navy" : i === 0 ? "bg-blue text-white" : "bg-cloud"}`}>
                <span className="text-sm font-semibold opacity-70">Step {i + 1}</span>
                <p className="mt-3 text-lg font-semibold">{w.d}</p>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-white/85" : i === 4 ? "text-navy/80" : "text-muted"}`}>{w.b}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-cloud py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="What's included" title={`${learningExperience.length} things that make the programme work.`} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {learningExperience.map((l) => (
              <div key={l.title} data-reveal className="flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-line">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue"><Icon name={l.icon} className="h-5 w-5" /></span>
                <div><p className="font-semibold">{l.title}</p><p className="mt-1.5 text-sm leading-relaxed text-muted">{l.body}</p></div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Methodology" title="Learn → Do → Review → Build" intro="The same loop, every module. It's how professionals learn on the job, compressed into a guided programme." />
          </div>
          <ol className="grid grid-cols-2 gap-4 lg:col-span-7">
            {methodology.map((m, i) => (
              <li key={m.title} data-reveal className="rounded-3xl bg-navy p-6 text-white">
                <span className="text-sm text-mist">0{i + 1}</span>
                <p className="mt-2 text-2xl font-semibold text-orange">{m.title}</p>
                <p className="mt-2 text-sm text-mist">{m.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-blue-50 py-16 lg:py-20">
        <Container className="max-w-4xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">About your certificate</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Your Digital Avasa completion certificate is project-based. It is awarded when you complete the required assignments and projects —
            so it represents work you've actually done, not just attendance.
          </p>
        </Container>
      </section>
      <AcademyCta />
    </>
  );
}
