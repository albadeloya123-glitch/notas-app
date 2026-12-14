import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:3000", "172.168.1.3:3000"],
    },
  },
};

export default nextConfig;
