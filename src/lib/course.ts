import { academyConfig, site } from "@/config/site";
import { curriculumTeaser, moduleCount, stages } from "@/content/academy";
import { orgId } from "./seo";

export function courseLd() {
  const p = academyConfig.programme;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.name,
    description:
      "Live, Telugu-led practical digital marketing programme covering Meta Ads, Facebook and Instagram advertising, lead generation, WhatsApp marketing and automation, sales funnels, email marketing, personal branding, freelancing and client acquisition.",
    url: `${site.url}/academy/${p.slug}`,
    inLanguage: ["te", "en"],
    provider: { "@type": "Organization", "@id": orgId, name: site.name, url: site.url },
    syllabusSections: stages.map((s) => ({ "@type": "Syllabus", name: s.name, description: s.line })),
    teaches: [...curriculumTeaser.map((m) => m.title), "Google Ads & AI Max", "Analytics & client reporting", "Sales funnels", "Email marketing & CRM"],
    coursePrerequisites: "No prior experience required",
    about: `${moduleCount}-module practical digital marketing programme`,
    educationalCredentialAwarded: "Project-based completion certificate",
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: p.price,
      priceSpecification: { "@type": "PriceSpecification", minPrice: p.price, priceCurrency: p.currency },
      priceCurrency: p.currency,
      url: `${site.url}/academy/enroll`,
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: p.duration ? p.duration : undefined,
      inLanguage: "te",
    },
  };
}
