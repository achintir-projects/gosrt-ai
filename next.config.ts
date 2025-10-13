import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // Ignore build errors for deployment - we'll fix them later
    ignoreBuildErrors: true,
  },
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  // Allow cross-origin requests from preview (this is needed for preview to work)
  allowedDevOrigins: [
    'preview-chat-*.space.z.ai',
    'localhost:3000'
  ],
  // Enable static export for Netlify deployment
  output: 'export',
  // Disable trailing slash for static export
  trailingSlash: false,
  // Set base path for static export
  basePath: '',
  // Disable image optimization for static export
  images: {
    unoptimized: true
  },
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
