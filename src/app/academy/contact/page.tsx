import { Mail } from "lucide-react";
import { Breadcrumbs, Container, JsonLd } from "@/components/ui";
import { AcademyPageHero } from "@/components/academy";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { academyConfig, site } from "@/config/site";

export const metadata = pageMeta({
  title: "Talk to an Advisor — Contact Digital Avasa Academy",
  description: "Book a free consultation with a Digital Avasa Academy advisor or send a programme enquiry. Get honest answers about the digital marketing programme.",
  path: "/academy/contact",
  mode: "academy",
});

export default function AcademyContact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "Contact", path: "/academy/contact" }])} />
      <AcademyPageHero eyebrow="Talk to an advisor" title="Not sure if the programme is right for you? Let's talk." telugu="ఉచిత కన్సల్టేషన్ — మీ సందేహాలు అడగండి." intro="Book a free consultation and an advisor will call you, or send a programme enquiry and we'll reply on WhatsApp.">
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "Contact" }]} />
      </AcademyPageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div id="consultation" className="scroll-mt-28 rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
            <span className="rounded-full bg-orange px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy">Free</span>
            <h2 className="mt-4 text-2xl font-semibold">Book a free consultation</h2>
            <p className="mt-2 text-muted">A short call to understand your goals and answer your questions. No pressure to enroll.</p>
            <div className="mt-8">
              <EnquiryForm type="academy-consultation" submitLabel="Request a call" successTitle="Thanks — an advisor will call you soon." successBody="We'll reach you on the WhatsApp number you shared, usually within one working day." whatsappMessage={academyConfig.advisorWhatsappMessage} />
            </div>
          </div>
          <div id="enquiry" className="scroll-mt-28 rounded-[2rem] bg-cloud p-6 sm:p-10">
            <h2 className="text-2xl font-semibold">Programme enquiry</h2>
            <p className="mt-2 text-muted">Ask about fees, timings, batches or anything else.</p>
            <div className="mt-8">
              <EnquiryForm type="academy-programme" defaults={{ programme: academyConfig.programme.name }} submitLabel="Send enquiry" whatsappMessage={academyConfig.whatsappMessage} />
            </div>
          </div>
        </Container>
        <Container className="mt-8">
          <div className="flex flex-col gap-4 rounded-[2rem] bg-navy p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-semibold">Prefer WhatsApp or email?</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink message={academyConfig.whatsappMessage} source="academy-contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-navy">
                {site.contact.whatsappDisplay}
              </WhatsAppLink>
              {site.contact.email && (
                <a href={`mailto:${site.contact.email}`} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold ring-1 ring-white/25 hover:bg-white/10">
                  <Mail className="h-[18px] w-[18px]" /> {site.contact.email}
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
