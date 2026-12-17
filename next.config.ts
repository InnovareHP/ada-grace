import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 40 is used for the faded hero background; 75 is the default elsewhere.
    qualities: [40, 75],
  },
};

export default nextConfig;
