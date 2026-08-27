import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  optimizeFonts: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "hls-global.in",
      },
      {
        protocol: "https",
        hostname: "f.hubspotusercontent20.net",
      },
     
    ],
  },
};

export default nextConfig;
