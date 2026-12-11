import Link from "next/link";
import { Symbol } from "@/components/Logo";
import { SimpleFooter } from "@/components/SimpleFooter";

export default function NotFound() {
  return (
    <>
      <main id="main" className="grid min-h-[70dvh] place-items-center bg-cloud px-4 py-24 text-center">
        <div>
          <Symbol className="mx-auto h-16 w-16" />
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-blue">404</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page doesn't exist.</h1>
          <p className="mt-3 text-muted">It may have moved. Where would you like to go?</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/studio" className="rounded-full bg-navy px-6 py-3.5 font-semibold text-white">Digital Avasa Studio</Link>
            <Link href="/academy" className="rounded-full bg-blue px-6 py-3.5 font-semibold text-white">Digital Avasa Academy</Link>
          </div>
        </div>
      </main>
      <SimpleFooter />
    </>
  );
}
