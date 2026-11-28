import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath,
  assetPrefix: basePath || undefined,
  deploymentId: "outbounds-v3",
  trailingSlash: false,
  poweredByHeader: false,
};

export default nextConfig;
