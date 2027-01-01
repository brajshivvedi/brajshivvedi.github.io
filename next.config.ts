import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static export so the site can be hosted on GitHub Pages (out/ folder).
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
