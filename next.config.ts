import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js dev tools indicator ("N" badge) — dev only, never in production
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
      },
    ],
  },
};

export default nextConfig;
