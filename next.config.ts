import type { NextConfig } from "next";

// Static export for GitHub Pages. The site is at the root of https://t-minus.site, so
// NEXT_PUBLIC_BASE_PATH is empty. Set it only to serve the site from a folder (e.g. "/t-minus").
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
