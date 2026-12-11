import { Breadcrumbs, Container, JsonLd } from "@/components/ui";
import { Faq } from "@/components/ui";
import { AcademyCta, AcademyPageHero } from "@/components/academy";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { academyFaqs } from "@/content/academy";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { academyConfig } from "@/config/site";

export const metadata = pageMeta({
  title: "FAQs — Digital Marketing Programme",
  description: "Answers to common questions about Digital Avasa Academy: language, live classes, laptop, certificate, payment, and what we do and don't promise.",
  path: "/academy/faq",
  mode: "academy",
});

export default function AcademyFaqPage() {
  return (
    <>
      <JsonLd data={faqLd(academyFaqs)} />
      <JsonLd data={breadcrumbLd([{ name: "Academy", path: "/academy" }, { name: "FAQs", path: "/academy/faq" }])} />
      <AcademyPageHero eyebrow="FAQs" title="Honest answers before you enroll." telugu="మీ సందేహాలకు సమాధానాలు." intro="Can't find what you're looking for? Ask an advisor on WhatsApp — we're happy to help.">
        <Breadcrumbs items={[{ label: "Academy", href: "/academy" }, { label: "FAQs" }]} />
      </AcademyPageHero>
      <section className="py-16 lg:py-24">
        <Container className="max-w-4xl">
          <Faq items={academyFaqs} />
          <div className="mt-12 rounded-3xl bg-cloud p-8 text-center">
            <p className="text-xl font-semibold">Still have a question?</p>
            <WhatsAppLink message={academyConfig.advisorWhatsappMessage} source="academy-faq" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-navy">
              Ask on WhatsApp
            </WhatsAppLink>
          </div>
        </Container>
      </section>
      <AcademyCta />
    </>
  );
}
