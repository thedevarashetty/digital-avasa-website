import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "blue", className = "" }: { children: ReactNode; tone?: "blue" | "orange" | "mist"; className?: string }) {
  const c = tone === "orange" ? "text-orange" : tone === "mist" ? "text-mist" : "text-blue";
  return (
    <p className={`flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${c} ${className}`}>
      <span aria-hidden="true" className="inline-block h-3 w-1.5 -skew-x-[30deg] bg-orange" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className = "",
  as: As = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div data-reveal className={`${align === "center" ? "mx-auto text-center [&>p:first-child]:justify-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow tone={tone === "dark" ? "orange" : "blue"}>{eyebrow}</Eyebrow>}
      <As className={`mt-4 text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem] ${tone === "dark" ? "text-white" : "text-navy"}`}>
        {title}
      </As>
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-mist" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-dark" | "blue" | "outline";
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function Button({ href, children, variant = "primary", className = "", external, arrow = true }: BtnProps) {
  const styles = {
    primary: "bg-orange text-navy hover:bg-orange-600",
    blue: "bg-blue text-white hover:bg-blue-700",
    secondary: "bg-navy text-white hover:bg-navy-700",
    "ghost-dark": "text-white ring-1 ring-white/25 hover:bg-white/10",
    outline: "text-navy ring-1 ring-navy/20 hover:ring-navy/50 hover:bg-white",
  }[variant];
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition ${styles} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Faq({ items, tone = "light" }: { items: { q: string; a: string }[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-line border-y border-line"}`}>
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className={`flex cursor-pointer items-start justify-between gap-6 py-6 text-left text-lg font-semibold ${dark ? "text-white" : "text-navy"}`}>
            {f.q}
            <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full transition group-open:rotate-45 ${dark ? "bg-white/10 text-orange" : "bg-blue-50 text-blue"}`}>
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className={`-mt-2 max-w-3xl pb-6 pr-12 leading-relaxed ${dark ? "text-mist" : "text-muted"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** A clearly labelled slot for content the owner still needs to supply. */
export function Placeholder({ title, note, tone = "light" }: { title: string; note: string; tone?: "light" | "dark" }) {
  return (
    <div className={`rounded-2xl border-2 border-dashed p-6 ${tone === "dark" ? "border-white/20 text-mist" : "border-line text-muted"}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${tone === "dark" ? "text-orange" : "text-blue"}`}>Coming soon</p>
      <p className={`mt-2 text-lg font-semibold ${tone === "dark" ? "text-white" : "text-navy"}`}>{title}</p>
      <p className="mt-1 text-sm leading-relaxed">{note}</p>
    </div>
  );
}

export function Breadcrumbs({ items, tone = "light" }: { items: { label: string; href?: string }[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${tone === "dark" ? "text-mist" : "text-muted"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {it.href ? (
              <Link href={it.href} className={`hover:underline ${tone === "dark" ? "hover:text-white" : "hover:text-navy"}`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "text-white" : "text-navy"}>{it.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
