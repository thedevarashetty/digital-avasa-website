import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { SocialLinks } from "./Social";
import { WhatsAppLink } from "./WhatsAppLink";
import { Container } from "./ui";
import { academyConfig, site, studioConfig } from "@/config/site";
import { services } from "@/content/studio";

function Col({ title, links, dark }: { title: string; links: { label: string; href: string }[]; dark: boolean }) {
  return (
    <div>
      <h2 className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-mist" : "text-muted"}`}>{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className={`text-[15px] transition ${dark ? "text-white/80 hover:text-white" : "text-navy/80 hover:text-blue"}`}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Bottom({ dark, other }: { dark: boolean; other: "studio" | "academy" }) {
  return (
    <div className={`mt-14 flex flex-col gap-4 border-t pt-8 text-sm sm:flex-row sm:items-center sm:justify-between ${dark ? "border-white/10 text-mist" : "border-line text-muted"}`}>
      <p>
        © {new Date().getFullYear()} {site.legalName}. {site.parent.url ? <a href={site.parent.url} className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">{site.endorsement}</a> : site.endorsement}.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/privacy" className="hover:underline">Privacy</Link>
        <Link href="/terms" className="hover:underline">Terms</Link>
        <Link href={`/${other}`} className={`inline-flex items-center gap-1 font-semibold ${dark ? "text-orange" : "text-blue"}`}>
          Visit {other === "studio" ? "Studio" : "Academy"} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function ContactBlock({ dark, message, source }: { dark: boolean; message: string; source: string }) {
  return (
    <div className="space-y-3">
      <WhatsAppLink message={message} source={source} className={`inline-flex items-center gap-2 text-[15px] font-semibold ${dark ? "text-white hover:text-orange" : "text-navy hover:text-blue"}`}>
        {site.contact.whatsappDisplay}
      </WhatsAppLink>
      {site.contact.email && (
        <a href={`mailto:${site.contact.email}`} className={`flex items-center gap-2 text-[15px] ${dark ? "text-white/80 hover:text-white" : "text-navy/80 hover:text-blue"}`}>
          <Mail className="h-[18px] w-[18px]" aria-hidden="true" /> {site.contact.email}
        </a>
      )}
      {site.contact.address && <p className={dark ? "text-mist" : "text-muted"}>{site.contact.address}</p>}
      {site.contact.hours && <p className={`text-sm ${dark ? "text-mist" : "text-muted"}`}>{site.contact.hours}</p>}
    </div>
  );
}

export function StudioFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden="true" className="studio-grid absolute inset-0 opacity-60" />
      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="reversed" className="h-8 w-auto" />
            <p className="mt-2 pl-1 text-sm font-medium tracking-wide text-mist">Studio</p>
            <p className="mt-6 max-w-sm leading-relaxed text-mist">
              Digital marketing and business growth for ambitious businesses in Hyderabad, Telangana and Andhra Pradesh.
            </p>
            <SocialLinks className="mt-6 text-white" />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <Col
              dark
              title="Services"
              links={[
                ...["meta-ads", "lead-generation", "social-media-management", "website-development", "personal-branding", "whatsapp-marketing"].map((s) => {
                  const svc = services.find((x) => x.slug === s)!;
                  return { label: svc.name, href: `/studio/services/${svc.slug}` };
                }),
                { label: "All services", href: "/studio/services" },
              ]}
            />
            <Col
              dark
              title="Studio"
              links={[
                { label: "Our approach", href: "/studio/process" },
                { label: "Portfolio & case studies", href: "/studio/portfolio" },
                { label: "About Studio", href: "/studio/about" },
                { label: "FAQs", href: "/studio#faq" },
                { label: "Start a project", href: "/studio/contact" },
              ]}
            />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-mist">Talk to us</h2>
              <div className="mt-4">
                <ContactBlock dark message={studioConfig.whatsappMessage} source="studio-footer" />
              </div>
            </div>
          </div>
        </div>
        <Bottom dark other="academy" />
      </Container>
    </footer>
  );
}

export function AcademyFooter() {
  return (
    <footer className="relative overflow-hidden bg-cloud text-navy">
      <div aria-hidden="true" className="academy-dots absolute inset-0 opacity-50" />
      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-8 w-auto" />
            <p className="mt-2 pl-1 text-sm font-medium tracking-wide text-muted">Academy</p>
            <p className="mt-6 max-w-sm leading-relaxed text-muted">
              Practical, Telugu-first digital marketing education for students, professionals, freelancers and business owners.
            </p>
            <p className="te mt-3 text-sm text-muted" lang="te">తెలుగులో నేర్చుకోండి. నిజమైన పనితో ఎదగండి.</p>
            <SocialLinks className="mt-6 text-navy" />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <Col
              dark={false}
              title="Learn"
              links={[
                { label: "All programmes", href: "/academy/programmes" },
                { label: "Digital Marketing Programme", href: "/academy/digital-marketing" },
                { label: "Detailed curriculum", href: "/academy/digital-marketing/curriculum" },
                { label: "Learning experience", href: "/academy/learning-experience" },
                { label: "Enroll", href: "/academy/enroll" },
              ]}
            />
            <Col
              dark={false}
              title="Academy"
              links={[
                { label: "About Academy", href: "/academy/about" },
                { label: "FAQs", href: "/academy/faq" },
                { label: "Talk to an advisor", href: "/academy/contact" },
              ]}
            />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Ask an advisor</h2>
              <div className="mt-4">
                <ContactBlock dark={false} message={academyConfig.whatsappMessage} source="academy-footer" />
              </div>
            </div>
          </div>
        </div>
        <Bottom dark={false} other="studio" />
      </Container>
    </footer>
  );
}
