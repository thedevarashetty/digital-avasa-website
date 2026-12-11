import { LegalPage } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMeta({ title: "Terms of Use", description: "Terms for using the Digital Avasa website.", path: "/terms" });

// NOTE(owner): Have this reviewed by a legal professional. Add refund and cancellation terms for the Academy before accepting payments.
export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="11 December 2026">
      <p>By using this website you agree to these terms.</p>
      <h2>Information on this website</h2>
      <p>We work to keep information on this website accurate, including services, programme details and fees. Final scope, pricing and dates are confirmed in writing before any engagement or enrolment.</p>
      <h2>No guarantees of outcomes</h2>
      <p>Studio services are provided on a best-effort basis; marketing results depend on many factors outside our control. Academy programmes provide training and do not guarantee employment, placement or income.</p>
      <h2>Programme fees, refunds and cancellations</h2>
      <p>Fees, payment terms and any refund or cancellation policy are shared with you before payment.</p>
      <h2>Intellectual property</h2>
      <p>The {site.name} name, logo and website content belong to {site.legalName}. Please don't reuse them without permission.</p>
      <h2>Contact</h2>
      <p>Questions about these terms? Email {site.contact.email ? <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : "us"}.</p>
    </LegalPage>
  );
}
