import type { NextConfig } from "next";

/**
 * Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
 * deployable on any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
 * Cache Components / Partial Prefetching are not supported with static export.
 */
const nextConfig: NextConfig = {
  output: "export",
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
