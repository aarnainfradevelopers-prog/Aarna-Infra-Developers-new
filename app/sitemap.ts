// app/sitemap.ts
import type { MetadataRoute } from "next";
import { blogArticles } from "./blogs/articles";

const BASE_URL = "https://aarnainfradevelopers.com";

const currentDate = new Date();

// Main pages with SEO priorities
const mainPages = [
  { path: "", priority: 1.0, changeFreq: "daily" as const },
  { path: "/about", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/contact", priority: 0.8, changeFreq: "weekly" as const },
  { path: "/openplots", priority: 0.9, changeFreq: "daily" as const },
  { path: "/open-plots-in-shadnagar", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/open-plots-in-kadthal", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/open-plots-in-sadashivpet", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/open-plots-in-balanagar", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/plots-near-future-city-hyderabad", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/plots-on-bangalore-highway", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/plots-on-srisailam-highway", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/plots-on-mumbai-highway", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/sky-villas-in-kokapet", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/farmlands", priority: 0.9, changeFreq: "daily" as const },
  { path: "/villas-houses", priority: 0.9, changeFreq: "daily" as const },
  { path: "/apartments", priority: 0.9, changeFreq: "daily" as const },
  { path: "/projects", priority: 0.9, changeFreq: "daily" as const },
  { path: "/services", priority: 0.8, changeFreq: "weekly" as const },
  { path: "/channel-partner", priority: 0.6, changeFreq: "monthly" as const },
  { path: "/career", priority: 0.5, changeFreq: "monthly" as const },
  { path: "/hmda-master-plan", priority: 0.7, changeFreq: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFreq: "yearly" as const },
  { path: "/terms-of-service", priority: 0.3, changeFreq: "yearly" as const },
  { path: "/thank-you", priority: 0.1, changeFreq: "yearly" as const },
];

// Blog pages synced automatically with published articles
const blogPages = [
  { path: "/blogs", priority: 0.7, changeFreq: "weekly" as const },
  ...blogArticles.map((article) => ({
    path: `/blogs/${article.slug}`,
    priority: 0.8,
    changeFreq: "monthly" as const,
  })),
];

// Active project pages with SEO priorities
const projectPages = [
  { path: "/projects/Golden-Terra", priority: 0.95, changeFreq: "weekly" as const },
  { path: "/projects/Magadha", priority: 0.95, changeFreq: "weekly" as const },
  { path: "/projects/Green-Meadows", priority: 0.95, changeFreq: "weekly" as const },
  { path: "/projects/Golden-City", priority: 0.95, changeFreq: "weekly" as const },
  { path: "/projects/srinivasam-open-plots-kadthal", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/projects/fortune-sonthalia-sky-villas", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/projects/Golden-Farm", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/projects/Oxy-Flora", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/projects/SLN-Sundaram-Palm-Villas", priority: 0.9, changeFreq: "weekly" as const },
  { path: "/projects/Myscape-Songs-Of-The-Sun", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/projects/Prestige-Spring-Heights", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/projects/The-Prestige-City", priority: 0.85, changeFreq: "weekly" as const },
  { path: "/projects/Yuva-Park", priority: 0.75, changeFreq: "monthly" as const },
  { path: "/projects/Karthikeya-Green-County", priority: 0.75, changeFreq: "monthly" as const },
  { path: "/projects/Golden-Valley", priority: 0.75, changeFreq: "monthly" as const },
  { path: "/projects/Sanjeevani-County", priority: 0.75, changeFreq: "monthly" as const },
  { path: "/projects/GNR-Vasavi-Nirvana", priority: 0.75, changeFreq: "monthly" as const },
  { path: "/projects/Godrej-Madison-Avenue", priority: 0.75, changeFreq: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const allPages = [...mainPages, ...blogPages, ...projectPages];

  return allPages.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    lastModified: currentDate,
    changeFrequency: page.changeFreq,
    priority: page.priority,
  }));
}
