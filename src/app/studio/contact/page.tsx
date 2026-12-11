import { CalendarDays, Mail } from "lucide-react";
import { Breadcrumbs, Container, JsonLd } from "@/components/ui";
import { StudioPageHero } from "@/components/studio";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site, studioConfig } from "@/config/site";

export const metadata = pageMeta({
  title: "Start a Project — Contact Digital Avasa Studio",
  description: "Tell us about your business and goals. Digital Avasa Studio will respond with an honest recommendation, usually within one working day.",
  path: "/studio/contact",
  mode: "studio",
});

const next = [
  { t: "We review your enquiry", b: "Usually within one working day." },
  { t: "A short consultation call", b: "We ask questions, understand your goals and share first thoughts." },
  { t: "A written proposal", b: "Scope, timeline and pricing — clear and in writing." },
];

export default function StudioContact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Studio", path: "/studio" }, { name: "Contact", path: "/studio/contact" }])} />
      <StudioPageHero eyebrow="Project enquiry" title={<>Let's grow your <span className="text-orange">business</span>.</>} intro="Tell us a little about your business and what you want to achieve. The more context you share, the more useful our first conversation will be.">
        <Breadcrumbs tone="dark" items={[{ label: "Studio", href: "/studio" }, { label: "Contact" }]} />
      </StudioPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="cut cut-lg bg-navy-800 p-6 ring-1 ring-white/10 sm:p-10">
              <h2 className="text-2xl font-semibold">Project enquiry</h2>
              <div className="mt-6">
                <EnquiryForm type="studio-project" tone="dark" submitLabel="Send project enquiry" whatsappMessage={studioConfig.whatsappMessage} />
              </div>
            </div>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-white p-8 text-navy">
              <h2 className="text-xl font-semibold">Prefer to talk first?</h2>
              <p className="mt-2 text-muted">Message us on WhatsApp for a quick reply, or book a free consultation.</p>
              <div className="mt-6 flex flex-col gap-3">
                <WhatsAppLink message={studioConfig.whatsappMessage} source="studio-contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-navy">
                  WhatsApp {site.contact.whatsappDisplay}
                </WhatsAppLink>
                {studioConfig.consultationUrl && (
                  <a href={studioConfig.consultationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white">
                    <CalendarDays className="h-[18px] w-[18px]" /> Book a free consultation
                  </a>
                )}
                {site.contact.email && (
                  <a href={`mailto:${site.contact.email}`} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-navy ring-1 ring-line hover:ring-navy/40">
                    <Mail className="h-[18px] w-[18px]" /> {site.contact.email}
                  </a>
                )}
              </div>
            </div>
            <div className="rounded-3xl p-8 ring-1 ring-white/10">
              <h2 className="text-xl font-semibold">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {next.map((n, i) => (
                  <li key={n.t} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange text-sm font-semibold text-navy">{i + 1}</span>
                    <div>
                      <p className="font-semibold">{n.t}</p>
                      <p className="text-sm text-mist">{n.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
