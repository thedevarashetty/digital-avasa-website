import type { ReactNode } from "react";
import { SimpleFooter } from "./SimpleFooter";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <main id="main" className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
          <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
          <div className="mt-10 space-y-6 leading-relaxed text-navy/85 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-navy [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-blue">
            {children}
          </div>
        </div>
      </main>
      <SimpleFooter />
    </>
  );
}
