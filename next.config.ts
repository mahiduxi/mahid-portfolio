import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  poweredByHeader: false,
  // Case study files are read at request time for unknown /work/<slug> URLs (Cache Components
  // renders those on demand), so make sure they are deployed with the server code.
  outputFileTracingIncludes: {
    "/work/**": ["./src/content/case-studies/**/*", "./src/assets/fonts/*"],
  },
  // sharp (19 MB) is only used while building: share images and icons are prebuilt, and Vercel
  // resizes photos with its own service. Leaving it out keeps the server functions small.
  outputFileTracingExcludes: {
    "/**": ["./node_modules/sharp/**/*", "./node_modules/@img/**/*"],
  },
  images: {
    // AVIF first (smallest), WebP fallback. PLAN.md section 8.
    formats: ["image/avif", "image/webp"],
    // 90 is for UI mockups with small text (case study stills); everything else uses 75.
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
