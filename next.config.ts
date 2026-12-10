import type { NextConfig } from "next";

// Static export for GitHub Pages. The site lives under /<repo-name>, so the
// deploy workflow sets NEXT_PUBLIC_BASE_PATH (e.g. "/t-minus"). Locally it's empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
