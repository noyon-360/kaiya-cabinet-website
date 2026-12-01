import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets `next dev` be opened from other devices on your network (e.g. your phone)
  // via this Mac's LAN address. Development only; production is unaffected.
  // Add your IP here if it changes.
  allowedDevOrigins: ["192.168.0.241"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
