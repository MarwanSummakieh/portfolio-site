import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Projects renamed in December 2026; keep old links working.
  async redirects() {
    return [
      { source: "/devlog/marwanos", destination: "/pc1", permanent: true },
      // PC1 has its own page.
      { source: "/devlog/pc1", destination: "/pc1", permanent: true },
      { source: "/devlog/mediawan", destination: "/devlog/media", permanent: true },
      { source: "/devlog/marusic", destination: "/devlog/music", permanent: true },
    ];
  },
};

export default nextConfig;
