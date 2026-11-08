import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en /portfolio_iancpcc. Con dominio propio, deja NEXT_PUBLIC_BASE_PATH vacío.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
