import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// A fully static site: `next build` writes plain HTML, CSS and JS to `out/`.
// No server features, no API routes, no image optimisation server.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // Put the CSS (about 6 kB gzipped per page) in each page's <head> instead
    // of separate files, so the first paint doesn't wait on a CSS request.
    inlineCss: true,
  },
};

// The docs pages are .mdx files in src/docs/content, imported by
// src/app/docs/[slug]/page.tsx. No remark or rehype plugins: heading ids come
// from src/mdx-components.tsx.
const withMDX = createMDX({});

export default withMDX(nextConfig);
