import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site estático: roda na Vercel sem servidor e mantém os mesmos endereços (/assets/...).
  output: "export",
  images: { unoptimized: true },
  experimental: { optimizePackageImports: ["@phosphor-icons/react"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
