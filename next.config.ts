import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/boca-lawn-care",
  assetPrefix: "/boca-lawn-care/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
