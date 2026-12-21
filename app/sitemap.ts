import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PAGES: [string, number][] = [
  ["/", 1],
  ["/features", 0.8],
  ["/how-it-works", 0.8],
  ["/support", 0.7],
  ["/register", 0.6],
  ["/privacy", 0.6],
  ["/delete-account", 0.5],
  ["/terms", 0.5],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: "2026-12-02",
    priority,
  }));
}
