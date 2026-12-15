import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/allProject", destination: "/projects", permanent: true }];
  },
};

export default nextConfig;
