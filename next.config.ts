import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    serverComponentsExternalPackages: ['@tanstack/react-query'],
  },
  images: {
    domains: ['openweathermap.org'],
  },
};

export default nextConfig;
