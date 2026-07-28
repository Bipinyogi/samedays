import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.samedayscourier.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async redirects() {
    // TODO: add legacy URL redirects
    return [];
  },
};

export default nextConfig;
