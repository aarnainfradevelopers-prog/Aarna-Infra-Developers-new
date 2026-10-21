import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CRITICAL: Disables source maps during prerender to fix the OOM crash.
  enablePrerenderSourceMaps: false, 

  experimental: {
    cpus: 4,
    webpackMemoryOptimizations: true,
    webpackBuildWorker: true,
    workerThreads: true,
    // Optional: Lower concurrency if memory is still tight
    // staticGenerationMaxConcurrency: 2, 
  },
  
  outputFileTracingExcludes: {
    "*": [
      "./public/assets/img/videos/**",
      "./node_modules/@swc/core/**",
      "./node_modules/caniuse-lite/**",
    ],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;