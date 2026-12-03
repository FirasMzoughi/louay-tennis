import type { NextConfig } from "next";

// "export" writes a plain static site to /out, so it can be hosted anywhere.
const nextConfig: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };

export default nextConfig;
