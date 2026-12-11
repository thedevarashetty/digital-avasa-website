export type Mode = "studio" | "academy";

export const MODE_COOKIE = "da_mode";
export const MODE_STORAGE = "da-mode";

export function modeFromPath(pathname: string): Mode | null {
  if (pathname === "/studio" || pathname.startsWith("/studio/")) return "studio";
  if (pathname === "/academy" || pathname.startsWith("/academy/")) return "academy";
  return null;
}

/**
 * Where the switcher should take the visitor in the other mode.
 * Equivalent pages map to each other; anything else goes to the other home.
 */
export function equivalentPath(pathname: string, target: Mode): string {
  const p = pathname.replace(/\/$/, "");
  const from = modeFromPath(p);
  if (!from || from === target) return `/${target}`;

  const rest = p.slice(`/${from}`.length); // e.g. "/about", "/services/meta-ads"

  if (target === "academy") {
    if (rest === "/about") return "/academy/about";
    if (rest === "/contact") return "/academy/contact";
    if (rest === "/process") return "/academy/learning-experience";
    if (rest === "/services" || rest === "/portfolio") return "/academy/programmes";
    if (rest.startsWith("/services/")) return "/academy/digital-marketing";
    return "/academy";
  }

  // target === "studio"
  if (rest === "/about") return "/studio/about";
  if (rest === "/contact" || rest === "/enroll") return "/studio/contact";
  if (rest === "/learning-experience") return "/studio/process";
  if (rest === "/programmes" || rest.startsWith("/digital-marketing")) return "/studio/services";
  if (rest === "/faq") return "/studio#faq";
  return "/studio";
}

export const nav: Record<Mode, { label: string; href: string }[]> = {
  studio: [
    { label: "Services", href: "/studio/services" },
    { label: "Approach", href: "/studio/process" },
    { label: "Work", href: "/studio/portfolio" },
    { label: "About", href: "/studio/about" },
  ],
  academy: [
    { label: "Programmes", href: "/academy/programmes" },
    { label: "Curriculum", href: "/academy/digital-marketing/curriculum" },
    { label: "Learning", href: "/academy/learning-experience" },
    { label: "About", href: "/academy/about" },
    { label: "FAQs", href: "/academy/faq" },
  ],
};

export const headerCta: Record<Mode, { label: string; href: string }> = {
  studio: { label: "Let's Grow Your Business", href: "/studio/contact" },
  academy: { label: "Enroll Now", href: "/academy/enroll" },
};
