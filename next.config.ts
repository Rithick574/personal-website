import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages are still prerendered at build time; only /api/ask runs on the server
  // (it holds the OpenRouter key), so deploy to a Node host such as Vercel.
  images: { unoptimized: true },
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
