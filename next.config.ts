import path from "node:path";
import type { NextConfig } from "next";

// Pin the project root so Next.js doesn't pick up a stray lockfile in a
// parent folder (e.g. ~/package-lock.json) and warn about it.
const root = path.resolve(__dirname);

const nextConfig: NextConfig = {
  turbopack: { root },
  outputFileTracingRoot: root,
  async redirects() {
    return [{ source: "/allProject", destination: "/projects", permanent: true }];
  },
};

export default nextConfig;
