import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server, like the dashboard's Docker image.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
