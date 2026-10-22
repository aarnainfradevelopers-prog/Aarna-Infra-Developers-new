// app/sitemap.ts
import type { MetadataRoute } from "next";

const BASE_URL = "https://aarnainfradevelopers.com";

const pages = [
  "",
  "/contact",
  "/channel-partner",
  "/career",
  "/apartments",
  "/projects",
  "/services",

  // Individual project pages
  "/projects/Golden-City",
  "/projects/Golden-Farm",
  "/projects/Golden-Terra",
  "/projects/Green-Meadows",
  "/projects/Magadha",
  "/projects/Myscape-Songs-Of-The-Sun",
  "/projects/Oxy-Flora",
  "/projects/Prestige-Spring-Heights",
  "/projects/SLN-Sundaram-Palm-Villas",
  "/projects/The-Prestige-City",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "daily" : "weekly",
    priority: page === "" ? 1 : page.startsWith("/projects/") ? 0.8 : 0.7,
  }));
}