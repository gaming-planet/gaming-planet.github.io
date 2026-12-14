import type { NextConfig } from "next";

// Static export: hosted on Vercel (https://ruijiameng.vercel.app), also builds for GitHub Pages.
// Images are pre-converted to WebP in /public, so the runtime optimizer isn't needed.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
