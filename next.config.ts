import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Modern formats first — the gallery PNGs drop ~20x in weight.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
    // Rail thumbnails are ~210-360px wide; keep small widths available.
    imageSizes: [96, 160, 210, 256, 320, 384],
  },
};
export default nextConfig;
