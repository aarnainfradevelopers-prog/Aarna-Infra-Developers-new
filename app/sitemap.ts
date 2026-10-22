// app/sitemap.ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://aarnainfradevelopers.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/contact",
    "/channel-partner",
    "/projects",
    "/apartments",
    "/career",
  ];

  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "daily" : "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}