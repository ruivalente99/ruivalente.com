import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@ruivalente99/bibliotheca"],
  serverExternalPackages: ["resend"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
