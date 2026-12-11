import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.philosophy,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F6FA",
    theme_color: "#0F1B3D",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
