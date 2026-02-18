import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use different build directories for each site to allow simultaneous dev servers
  distDir: process.env.NEXT_DIST_DIR || ".next",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8080",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: process.env.NEXT_IMAGE_DOMAIN || "localhost",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
