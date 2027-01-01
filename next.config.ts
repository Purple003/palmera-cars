import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // This app lives inside the parent portfolio repo; pin the root to this package.
  turbopack: { root: process.cwd() },
}

export default nextConfig
