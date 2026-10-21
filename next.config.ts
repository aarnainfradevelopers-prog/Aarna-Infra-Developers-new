
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   productionBrowserSourceMaps: false,

//   experimental: {
//     workerThreads: false,
//     cpus: 2,
//     webpackMemoryOptimizations: true,
//   },

//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// export default nextConfig;




import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,

 experimental: {
  cpus: 1,
  webpackMemoryOptimizations: true,
  webpackBuildWorker: false,
},
};

export default nextConfig;
