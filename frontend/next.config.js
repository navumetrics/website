// frontend/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // If using next/image, this disables optimization (required for static export)
  images: { unoptimized: true },
  // Optional: produce folder-style URLs like /about/ with /about/index.html
  // trailingSlash: true,
};
module.exports = nextConfig;
