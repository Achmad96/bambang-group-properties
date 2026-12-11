import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  images: {
    unoptimized: true,
  },
  allowedDevOrigins:[
    "https://4fpb43q0-3000.asse.devtunnels.ms/"
  ]
};

export default nextConfig;
