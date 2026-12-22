import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // The first version of the site had four placeholder collections.
  async redirects() {
    return ["everyday-essentials", "timeless-pieces", "everyday-comfort", "new-arrivals"].map(
      (slug) => ({ source: `/collections/${slug}`, destination: "/collections", permanent: true }),
    );
  },
  partialPrefetching: true,
  images: {
    // Only the landscapes and the sheep come from Unsplash. All product
    // photography is in /public/images.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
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
