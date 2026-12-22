/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  async redirects() {
    return [
      { source: '/arena/civiclens', destination: '/arena/sdg-sprints-2026', permanent: true },
      { source: '/arena/digiedu', destination: '/arena/sdg-sprints-2026', permanent: true },
      { source: '/arena/ecochain-lanka', destination: '/arena/sdg-sprints-2026', permanent: true },
      { source: '/arena/skilllink-lanka', destination: '/arena/sdg-sprints-2026', permanent: true },
    ]
  },
  outputFileTracingIncludes: {
    '/certificate-folder/[[...path]]': ['./certificate-folder/**/*'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
