import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs, Container, Eyebrow, JsonLd, Placeholder, SectionHeading } from "@/components/ui";
import { AcademyCta, AcademyPageHero } from "@/components/academy";
import { whyLearn } from "@/content/academy";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMeta({
  title: "About Digital Avasa Academy",
  description: "Digital Avasa Academy is a Telugu-first practical digital education division bridging the gap between theory and real-world execution.",
  path: "/academy/about",
  mode: "academy",
});

export default function AcademyAbout() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "About", path: "/academy/about" }])} />
      <AcademyPageHero eyebrow="About Academy" title={<>We help people develop the skills to <span className="text-blue">grow</span>.</>} telugu="మన భాషలో, ప్రాక్టికల్ డిజిటల్ విద్య." intro={site.philosophy}>
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "About" }]} />
      </AcademyPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Close the gap between learning and doing.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7">
            <p>
              Thousands of students and professionals in Telangana and Andhra Pradesh want to work in digital marketing. Many finish courses
              that are heavy on theory and light on practice — and still don't feel ready to run a real campaign or speak to a real client.
            </p>
            <p>
              Digital Avasa Academy was created to change that. We teach in Telugu so concepts land properly, use English materials so you're ready
              for professional work, and make every module end in something you actually build.
            </p>
            <p>
              We're part of <strong className="text-navy">Digital Avasa</strong>, which also runs{" "}
              <Link href="/studio" className="font-semibold text-blue underline-offset-4 hover:underline">Digital Avasa Studio</Link>, a marketing and
              growth studio for businesses. That connection keeps the Academy grounded in how marketing is done today.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-cloud py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="What we believe" title="Four principles behind every class." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyLearn.map((w) => (
              <div key={w.title} data-reveal className="rounded-3xl bg-white p-7 ring-1 ring-line">
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SectionHeading eyebrow="Instructors" title="Learn from practitioners." />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            <Placeholder title="Lead instructor profile" note="Instructor name, photo, experience and areas of expertise will be published here." />
            <Placeholder title="Mentors & guest experts" note="Mentors who review assignments and run doubt-clearing sessions will be listed here." />
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white lg:py-20">
        <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow tone="orange">{site.endorsement}</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">From skills to careers.</h2>
            <p className="mt-3 text-mist">
              Digital Avasa is part of HireVista Careers, which focuses on careers and placements. Learners who want help with their job search can
              connect with HireVista after the programme. We don't promise jobs — we help you become someone worth hiring.
            </p>
          </div>
          {site.parent.url && (
            <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-navy">
              Visit HireVista Careers <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </Container>
      </section>
      <AcademyCta />
    </>
  );
}
