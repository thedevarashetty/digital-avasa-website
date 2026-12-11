"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo, Symbol } from "./Logo";
import { equivalentPath, headerCta, modeFromPath, nav, MODE_COOKIE, MODE_STORAGE, type Mode } from "@/lib/modes";

type Curtain = { state: "idle" | "cover" | "reveal"; mode: Mode };

function rememberMode(mode: Mode) {
  try {
    localStorage.setItem(MODE_STORAGE, mode);
  } catch {}
  document.cookie = `${MODE_COOKIE}=${mode}; path=/; max-age=31536000; samesite=lax`;
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const routeMode = modeFromPath(pathname);
  const [remembered, setRemembered] = useState<Mode | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [curtain, setCurtain] = useState<Curtain>({ state: "idle", mode: "studio" });
  const safety = useRef<number | undefined>(undefined);

  // The mode that styles the header: the page's mode, or the visitor's last choice on shared pages.
  const mode: Mode | null = routeMode ?? (pathname === "/" ? null : remembered);

  useEffect(() => {
    try {
      const m = localStorage.getItem(MODE_STORAGE);
      if (m === "studio" || m === "academy") setRemembered(m);
    } catch {}
  }, []);

  useEffect(() => {
    if (routeMode) {
      rememberMode(routeMode);
      setRemembered(routeMode);
    }
    setOpen(false);
  }, [routeMode, pathname]);

  // Finish the curtain once the new route has rendered.
  useEffect(() => {
    if (curtain.state === "cover" && routeMode === curtain.mode) {
      const t = window.setTimeout(() => setCurtain((c) => ({ ...c, state: "reveal" })), 60);
      return () => window.clearTimeout(t);
    }
    if (curtain.state === "reveal") {
      const t = window.setTimeout(() => setCurtain((c) => ({ ...c, state: "idle" })), 520);
      return () => window.clearTimeout(t);
    }
  }, [curtain, routeMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const switchTo = useCallback(
    (target: Mode, e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
      e.preventDefault();
      if (target === routeMode) return;
      const href = equivalentPath(pathname, target);
      rememberMode(target);
      setOpen(false);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        router.push(href);
        return;
      }
      router.prefetch(href);
      setCurtain({ state: "cover", mode: target });
      window.setTimeout(() => router.push(href), 400);
      window.clearTimeout(safety.current);
      safety.current = window.setTimeout(() => setCurtain((c) => (c.state === "cover" ? { ...c, state: "reveal" } : c)), 3000);
    },
    [pathname, routeMode, router],
  );

  const dark = mode === "studio";
  const links = mode ? nav[mode] : [];
  const cta = mode ? headerCta[mode] : null;

  return (
    <>
      <header
        className={[
          "sticky top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
          dark ? "bg-navy/90 text-white" : "bg-white/90 text-navy",
          scrolled ? (dark ? "shadow-[0_1px_0_rgb(255_255_255/0.08)]" : "shadow-[0_1px_0_var(--color-line)]") : "",
          "backdrop-blur-md",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-20 lg:gap-6 lg:px-8">
          <Link href={mode ? `/${mode}` : "/"} className="shrink-0" aria-label={mode ? `Digital Avasa ${mode === "studio" ? "Studio" : "Academy"} home` : "Digital Avasa home"}>
            {/* Brand guideline: below 120px wide, use the symbol on its own */}
            <Symbol variant={dark ? "reversed" : "color"} className="h-8 w-8 min-[420px]:hidden" />
            <Logo variant={dark ? "reversed" : "color"} className="hidden h-[22px] w-auto min-[420px]:block sm:h-7 lg:h-8" priority />
          </Link>

          <ModeSwitcher current={routeMode} dark={dark} pathname={pathname} onSwitch={switchTo} className="ml-auto lg:ml-4" />

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => {
                const active = pathname === l.href || pathname.startsWith(l.href + "/");
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "rounded-full px-3.5 py-2 text-[15px] font-medium transition",
                        active
                          ? dark ? "bg-white/10 text-white" : "bg-blue-50 text-blue"
                          : dark ? "text-white/75 hover:text-white" : "text-navy/70 hover:text-navy",
                      ].join(" ")}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {cta && (
            <Link
              href={cta.href}
              className="hidden items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-[15px] font-semibold text-navy transition hover:bg-orange-600 lg:inline-flex"
            >
              {cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}

          {mode && (
            <button
              type="button"
              className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${dark ? "hover:bg-white/10" : "hover:bg-cloud"}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>

      </header>

        {/* Mobile menu */}
      {mode && (
        <div
          id="mobile-menu"
          hidden={!open}
          className={`fixed inset-x-0 top-16 bottom-0 z-[45] overflow-y-auto lg:hidden ${dark ? "bg-navy text-white" : "bg-white text-navy"}`}
        >
          <div className="flex min-h-full flex-col px-5 pb-10 pt-6">
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-mist" : "text-muted"}`}>
              {mode === "studio" ? "Digital Avasa Studio" : "Digital Avasa Academy"}
            </p>
            <ul className="mt-4 divide-y divide-current/10 border-y border-current/10">
              <li>
                <Link href={`/${mode}`} className="flex items-center justify-between py-4 text-xl font-semibold">
                  Home <ArrowRight className="h-5 w-5 opacity-50" />
                </Link>
              </li>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined} className="flex items-center justify-between py-4 text-xl font-semibold">
                    {l.label} <ArrowRight className="h-5 w-5 opacity-50" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/${mode}/contact`} className="flex items-center justify-between py-4 text-xl font-semibold">
                  Contact <ArrowRight className="h-5 w-5 opacity-50" />
                </Link>
              </li>
            </ul>
            {cta && (
              <Link href={cta.href} className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-4 text-base font-semibold text-navy">
                {cta.label} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <div className={`mt-auto rounded-2xl p-5 pt-5 ${dark ? "bg-white/5" : "bg-cloud"}`}>
              <p className="text-sm font-semibold">
                {mode === "studio" ? "Want to learn these skills yourself?" : "Need marketing done for your business?"}
              </p>
              <a
                href={`/${mode === "studio" ? "academy" : "studio"}`}
                onClick={(e) => switchTo(mode === "studio" ? "academy" : "studio", e)}
                className={`mt-2 inline-flex items-center gap-1.5 text-sm font-semibold ${dark ? "text-orange" : "text-blue"}`}
              >
                Switch to {mode === "studio" ? "Academy" : "Studio"} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mode switch curtain: a 45° sweep echoing the logo stem */}
      <div
        aria-hidden="true"
        className={`mode-curtain ${curtain.mode === "studio" ? "bg-navy" : "bg-blue"}`}
        data-state={curtain.state === "idle" ? undefined : curtain.state}
        style={curtain.state === "idle" ? { width: "120%" } : undefined}
      >
        <div className="absolute inset-y-0 right-0 w-6 bg-orange" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="skew-x-12 text-[min(14vw,10rem)] font-semibold tracking-tight text-white/95">
            {curtain.mode === "studio" ? "Studio" : "Academy"}
          </span>
        </div>
      </div>
    </>
  );
}

export function ModeSwitcher({
  current,
  dark,
  pathname,
  onSwitch,
  className = "",
}: {
  current: Mode | null;
  dark: boolean;
  pathname: string;
  onSwitch: (m: Mode, e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  const items: { mode: Mode; label: string }[] = [
    { mode: "studio", label: "Studio" },
    { mode: "academy", label: "Academy" },
  ];
  return (
    <div
      role="group"
      aria-label="Switch between Digital Avasa Studio and Academy"
      className={[
        "relative grid shrink-0 grid-cols-2 rounded-full p-1 text-[11.5px] font-semibold sm:text-sm",
        dark ? "bg-white/8 ring-1 ring-white/15" : "bg-cloud ring-1 ring-line",
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-[transform,background-color,opacity] duration-500 ease-[var(--ease-brand)]",
          current === "academy" ? "translate-x-full bg-blue" : "translate-x-0",
          current === "studio" ? "bg-orange" : "",
          current ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />
      {items.map((it) => {
        const active = current === it.mode;
        return (
          <a
            key={it.mode}
            href={current ? equivalentPath(pathname, it.mode) : `/${it.mode}`}
            onClick={(e) => onSwitch(it.mode, e)}
            aria-current={active ? "true" : undefined}
            className={[
              "relative z-10 rounded-full px-2.5 py-1.5 text-center uppercase tracking-[0.06em] transition-colors duration-300 sm:px-5 sm:py-2 sm:tracking-[0.12em]",
              active
                ? it.mode === "studio" ? "text-navy" : "text-white"
                : dark ? "text-white/70 hover:text-white" : "text-navy/60 hover:text-navy",
            ].join(" ")}
          >
            {it.label}
          </a>
        );
      })}
    </div>
  );
}
