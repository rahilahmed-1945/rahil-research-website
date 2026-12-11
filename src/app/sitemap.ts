import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/research", "/publications", "/projects", "/background", "/cv", "/contact"];
  return [
    ...routes.map((r) => ({ url: `${siteUrl}${r}`, priority: r === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, priority: 0.7 })),
  ];
}
