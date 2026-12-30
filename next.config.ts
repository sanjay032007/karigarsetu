import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isPages ? "export" : undefined,
  basePath: isPages ? "/karigarsetu" : "",
  assetPrefix: isPages ? "/karigarsetu/" : undefined,
  trailingSlash: isPages ? true : false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
