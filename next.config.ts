import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Runs as a Node process on Hostinger via Passenger (see server.js).
  output: "standalone",
  // Pin the file-tracing root to this project (a stray lockfile in $HOME would
  // otherwise be inferred as the workspace root and mis-scope standalone output).
  outputFileTracingRoot: path.join(__dirname),
  // Serve pre-optimized local assets directly — keeps behaviour identical
  // in the Node standalone server and the static-export fallback, and avoids
  // a runtime dependency on the image optimizer / sharp on shared hosting.
  images: { unoptimized: true },
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
};

export default nextConfig;
