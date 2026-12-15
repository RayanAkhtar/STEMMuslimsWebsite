/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // bundling node-ical breaks its BigInt use during the build
  serverExternalPackages: ['node-ical'],
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/careers/hoodie",
        destination: "/quarter-zip",
        permanent: true,
      },
      {
        source: "/hoodie",
        destination: "/quarter-zip",
        permanent: true,
      },
      {
        source: "/careers/events/careers-fair",
        destination: "/careers/careers-fair",
        permanent: true,
      },
      {
        // the events listing was merged into the main careers page
        source: "/careers/events/:path*",
        destination: "/careers",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  // Your other configurations...
};

module.exports = nextConfig;