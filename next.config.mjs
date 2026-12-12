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
  // The local studio uploads images through a Server Action (10 MB cap); the default limit is 1 MB.
  // Only raised in development, where the studio exists.
  ...(process.env.NODE_ENV === 'development' && {
    experimental: { serverActions: { bodySizeLimit: '11mb' } },
  }),
};

export default nextConfig;
