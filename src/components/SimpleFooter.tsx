import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/config/site";

export function SimpleFooter() {
  return (
    <footer className="border-t border-line bg-cloud">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Logo className="h-7 w-auto" />
          <p className="mt-2 text-sm text-muted">{site.endorsement}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm font-semibold">
          <Link href="/studio" className="hover:text-blue">Studio</Link>
          <Link href="/academy" className="hover:text-blue">Academy</Link>
          <Link href="/privacy" className="hover:text-blue">Privacy</Link>
          <Link href="/terms" className="hover:text-blue">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
