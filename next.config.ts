import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // Don't ignore build errors - we want to catch them
    ignoreBuildErrors: false,
  },
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  // Allow cross-origin requests from preview (this is needed for preview to work)
  allowedDevOrigins: [
    'preview-chat-*.space.z.ai',
    'localhost:3000'
  ],
  webpack: (config, { dev }) => {
    if (dev) {
      // Don't ignore file changes - we want hot reloading
      config.watchOptions = {
        ignored: [], // Watch all files
      };
    }
    return config;
  },
  eslint: {
    // Don't ignore ESLint errors during builds
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
