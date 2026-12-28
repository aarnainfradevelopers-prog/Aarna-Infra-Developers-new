

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,

  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },

  experimental: {
    cpus: 1,
    webpackMemoryOptimizations: true,
    webpackBuildWorker: false,
    staticGenerationMaxConcurrency: 1,
    staticGenerationMinPagesPerWorker: 1,
  },

  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/openplots.html", destination: "/openplots", permanent: true },
      { source: "/villas-houses.html", destination: "/villas-houses", permanent: true },
      { source: "/apartments.html", destination: "/apartments", permanent: true },
      { source: "/farmlands.html", destination: "/farmlands", permanent: true },
      { source: "/career.html", destination: "/career", permanent: true },
      { source: "/channel-partner.html", destination: "/channel-partner", permanent: true },
      { source: "/hmda-master-plan.html", destination: "/hmda-master-plan", permanent: true },
      { source: "/blogs.html", destination: "/blogs", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms-of-service.html", destination: "/terms-of-service", permanent: true },
      { source: "/projects/:slug.html", destination: "/projects/:slug", permanent: true },
      { source: "/blogs/:slug.html", destination: "/blogs/:slug", permanent: true },
    ];
  },
};

export default nextConfig;

