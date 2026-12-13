import type { MetadataRoute } from "next";

import { collections } from "@/content/collections";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/collections", "/merino", "/our-story", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const collectionPages = collections.map((c) => ({
    url: `${site.url}/collections/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...collectionPages];
}
