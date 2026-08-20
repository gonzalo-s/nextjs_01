import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The URL reaches the browser only as an image source. Product JSON still flows
    // through our server-side BFF; the UI never fetches DummyJSON product data.
    remotePatterns: [{ protocol: "https", hostname: "cdn.dummyjson.com" }],
  },
};

export default nextConfig;
