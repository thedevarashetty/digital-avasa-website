import { CreditCard, ShieldCheck } from "lucide-react";
import { Breadcrumbs, Container, JsonLd } from "@/components/ui";
import { AcademyPageHero, PriceCard, SyllabusNote } from "@/components/academy";
import { EnquiryForm } from "@/components/EnquiryForm";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { academyConfig, inr } from "@/config/site";

export const metadata = pageMeta({
  title: "Enroll — Practical Digital Marketing Programme",
  description: "Reserve your seat in the Digital Avasa Academy practical digital marketing programme. Launch price with live Telugu-led classes, projects and certificate.",
  path: "/academy/enroll",
  mode: "academy",
});

const steps = [
  { t: "Reserve your seat", b: "Fill the enrollment form below." },
  { t: "Confirmation call", b: "Our team confirms your batch, timings and answers any questions." },
  { t: "Secure payment", b: "Pay the programme fee through a secure payment link." },
  { t: "Welcome kit", b: "Receive your joining details and Telegram community access." },
];

export default function EnrollPage() {
  const p = academyConfig.programme;
  const pay = academyConfig.paymentUrl;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Enroll", path: "/academy/enroll" }])} />
      <AcademyPageHero eyebrow="Enrollment" title={<>Reserve your seat — <span className="text-blue">from {inr(p.price)}</span>.</>} telugu="మీ సీటు ఇప్పుడే రిజర్వ్ చేసుకోండి." intro={`${p.name} — live, Telugu-led, practical. Fill the form and an advisor will confirm your plan, batch and fee, and share the secure payment link.`}>
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Enroll" }]} />
      </AcademyPageHero>

      <section className="py-16 lg:py-24">
        <Container>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className={`rounded-3xl p-6 ${i === 0 ? "bg-blue text-white" : "bg-cloud"}`}>
                <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold ${i === 0 ? "bg-white text-blue" : "bg-white text-navy ring-1 ring-line"}`}>{i + 1}</span>
                <p className="mt-4 font-semibold">{s.t}</p>
                <p className={`mt-1 text-sm ${i === 0 ? "text-white/80" : "text-muted"}`}>{s.b}</p>
              </li>
            ))}
          </ol>
        </Container>
        <Container className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
              <h2 className="text-2xl font-semibold">Enrollment form</h2>
              <p className="mt-2 text-muted">Takes about a minute. No payment is taken on this form.</p>
              <div className="mt-8">
                <EnquiryForm
                  type="academy-enrollment"
                  defaults={{ programme: p.name }}
                  submitLabel="Reserve my seat"
                  successTitle="Your seat request is in!"
                  successBody="Our team will contact you on WhatsApp to confirm your batch and share the secure payment link."
                  whatsappMessage={`Hi, I'd like to enroll in the ${p.name}.`}
                />
              </div>
            </div>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <PriceCard compact showCta={false} />
            <SyllabusNote />
            <div className="rounded-3xl bg-cloud p-6">
              {pay ? (
                <>
                  <p className="flex items-center gap-2 font-semibold"><CreditCard className="h-5 w-5 text-blue" /> Already spoken to our team?</p>
                  <p className="mt-2 text-sm text-muted">Pay the programme fee securely online.</p>
                  <a href={pay} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-semibold text-navy">Pay securely</a>
                </>
              ) : (
                <p className="flex items-start gap-3 text-sm text-muted"><ShieldCheck className="h-5 w-5 shrink-0 text-blue" />Payment is made through a secure payment link shared by our team after your seat is confirmed.</p>
              )}
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
