/* ==========================================================
 * NEXT.CONFIG.TS — Blueprint Section 3.4.3
 * Image optimization configuration
 * ========================================================== */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Blueprint Section 3.4.3 — Image optimization formats
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 is the default for every image; 95 is reserved for the hero
    // headshot, a face at large size where 75 visibly smears skin and hair.
    qualities: [75, 95],
  },
  // Force revalidation on resume PDF so CDN never serves a stale copy
  async headers() {
    return [
      {
        source: "/Kartik_Resume.pdf",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
