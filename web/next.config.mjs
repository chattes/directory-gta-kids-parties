/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old static share image is now generated from the data; keep its URL working.
  async rewrites() {
    return [{ source: '/og-image.png', destination: '/og/site/home' }];
  },
  async redirects() {
    return [
      {
        source: '/venues/space-centre-vaughan',
        destination: '/venues/space-center-playground',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
