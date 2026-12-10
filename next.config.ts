import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  images: {
    deviceSizes: [384, 480, 560, 672, 768, 896, 1024, 1200, 1440],
    imageSizes: [32, 48, 64, 80, 96, 112, 128, 160, 192, 256, 320],
    qualities: [65, 75],
  },
};

export default config;
