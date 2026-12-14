import type { NextConfig } from "next";

// Hosted on Cloudflare Pages as a static export. The Tina admin is the static
// app `tinacms build` writes to public/admin, so no server route is needed.
// basePath stays env-driven (empty on Vercel) in case a GitHub Pages build is
// ever run again with NEXT_PUBLIC_BASE_PATH=/leisureland.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath,
  trailingSlash: true,

  // Static export for Cloudflare Pages (free, unmetered bandwidth). Vercel's
  // image optimizer was what used up the Hobby plan's Fast Origin Transfer, so
  // images are served as-is; the originals in public/ are pre-compressed
  // (max 1600px, JPEG q74) instead.
  output: "export",
  images: { unoptimized: true },

  // The old-URL 301 redirects (SEO Plan doc 09) live in public/_redirects,
  // which Cloudflare Pages serves; `redirects()` is not supported by a static
  // export.
};

export default nextConfig;
