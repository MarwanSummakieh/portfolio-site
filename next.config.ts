import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Projects renamed in December 2026; keep old links working.
  async redirects() {
    return [
      { source: "/devlog/marwanos", destination: "/devlog/pc1", permanent: true },
      { source: "/devlog/mediawan", destination: "/devlog/media", permanent: true },
      { source: "/devlog/marusic", destination: "/devlog/music", permanent: true },
    ];
  },
};

export default nextConfig;
