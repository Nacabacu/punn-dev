/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/feed.xml',
        destination: '/api/feed',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
