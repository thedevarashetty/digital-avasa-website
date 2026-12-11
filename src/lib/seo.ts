import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMeta({
  title,
  description,
  path,
  mode,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  mode?: "studio" | "academy";
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${site.url}${path}`;
  const ogImage = mode ? `/og/${mode}.png` : "/og/digital-avasa.png";
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: mode ? `Digital Avasa ${mode === "studio" ? "Studio" : "Academy"}` : "Digital Avasa" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

export const orgId = `${site.url}/#organization`;

export function organizationLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/app-icon.png`,
    slogan: site.tagline,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.parent.name ? { parentOrganization: { "@type": "Organization", name: site.parent.name, ...(site.parent.url ? { url: site.parent.url } : {}) } } : {}),
    address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
    areaServed: site.serviceAreas.map((a) => ({ "@type": "State", name: a })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
