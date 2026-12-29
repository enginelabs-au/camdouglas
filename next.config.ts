import type { NextConfig } from "next";

const downloads = [
  "byob-windows-1.3.0.exe",
  "byob-mac-1.3.0.pkg",
  "byob-linux-1.3.0.deb",
  "byob-linux-1.3.0.rpm",
  "byob-source-1.3.0.zip",
  "byob-linux-1.3.0.deb.asc",
  "byob-linux-1.3.0.rpm.asc",
  "byob-windows-1.3.1.exe",
  "byob-mac-1.3.1.pkg",
  "byob-linux-1.3.1.deb",
  "byob-linux-1.3.1.rpm",
  "byob-source-1.3.1.zip",
  "byob-linux-1.3.1.deb.asc",
  "byob-linux-1.3.1.rpm.asc",
  "byob-public.asc",
];

const nextConfig: NextConfig = {
  transpilePackages: [],
  agentRules: false,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/byob",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'none'; object-src 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/downloads/byob/:path*",
        headers: [{ key: "X-Content-Type-Options", value: "nosniff" }],
      },
      ...downloads.map(filename => ({
        source: "/downloads/byob/" + filename,
        headers: [
          { key: "Content-Disposition", value: 'attachment; filename="' + filename + '"' },
        ],
      })),
      {
        source: "/products.tsv",
        headers: [
          { key: "Content-Type", value: "text/tab-separated-values; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=300" },
        ],
      },
    ];
  },
};

export default nextConfig;
