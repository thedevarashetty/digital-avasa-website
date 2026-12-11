import { LegalPage } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Digital Avasa collects and uses the information you share through this website.", path: "/privacy" });

// NOTE(owner): Have this reviewed by a legal professional before launch, especially for compliance with India's DPDP Act, 2023.
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="11 December 2026">
      <p>This policy explains what information {site.name} (“we”, “us”) collects through this website and how we use it.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you submit in our forms, such as your name, business name, email address, WhatsApp number and the message you send.</li>
        <li>Basic usage information collected by analytics tools (if enabled), such as pages visited and device type.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry, consultation request or enrollment request.</li>
        <li>To contact you on WhatsApp, phone or email about the service or programme you asked about.</li>
        <li>To understand how the website is used and improve it.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>We use trusted service providers to operate this website, deliver form submissions and measure website performance (for example hosting, email and analytics providers). They process data only to provide those services.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete the information you've shared with us, or to stop contacting you, at any time.</p>
      <h2>Contact</h2>
      <p>For privacy questions, email {site.contact.email ? <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> : "us"}.</p>
    </LegalPage>
  );
}
