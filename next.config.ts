import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Real brand, ambassador and partner assets are served from the organisation's own hosts.
    remotePatterns: [
      { protocol: "https", hostname: "prarambh.rnisargfoundation.com", pathname: "/assets/**" },
      { protocol: "https", hostname: "rnisarg.s3.us-east-1.amazonaws.com", pathname: "/prarambh/**" },
    ],
    qualities: [75, 90],
  },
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
