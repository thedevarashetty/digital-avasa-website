import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const studio = ["", "/services", "/process", "/portfolio", "/about", "/contact"].map((p) => `/studio${p}`);
  const academy = ["", "/programmes", "/digital-marketing", "/digital-marketing/curriculum", "/learning-experience", "/about", "/faq", "/contact", "/enroll"].map((p) => `/academy${p}`);
  const svc = services.map((s) => `/studio/services/${s.slug}`);
  return ["/", ...studio, ...svc, ...academy, "/privacy", "/terms"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "/" || path === "/studio" || path === "/academy" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/studio" || path === "/academy" || path === "/academy/digital-marketing" ? 0.9 : path.includes("privacy") || path.includes("terms") ? 0.2 : 0.7,
  }));
}
