"use client";
import { usePathname } from "next/navigation";

/** Telugu tagline in the Academy footer — hidden on the curriculum page by request. */
export function FooterTeluguLine() {
  const pathname = usePathname();
  if (pathname?.startsWith("/academy/digital-marketing/curriculum")) return null;
  return (
    <p className="te mt-3 text-sm text-muted" lang="te">
      తెలుగులో నేర్చుకోండి. నిజమైన పనితో ఎదగండి.
    </p>
  );
}
