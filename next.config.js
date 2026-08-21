/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  experimental: {
    serverComponentsExternalPackages: ["sql.js"],
  },
  eslint: { ignoreDuringBuilds: true },
};

module.exports = nextConfig;
