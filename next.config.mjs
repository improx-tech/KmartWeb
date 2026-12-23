/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 2592000, // 30 days cache for optimized remote images
    deviceSizes: [375, 414, 640, 768, 1024, 1280, 1440],
    imageSizes: [36, 48, 64, 96, 128, 160, 192, 256],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: '/cart',
        destination: '/?open=cart',
        permanent: false,
      },
      {
        source: '/checkout',
        destination: '/?open=checkout',
        permanent: false,
      },
      {
        source: '/location',
        destination: '/?open=location',
        permanent: false,
      },
      {
        source: '/orders',
        destination: '/?open=orders',
        permanent: false,
      },
      {
        source: '/login',
        destination: '/?open=auth',
        permanent: false,
      },
      {
        source: '/otp',
        destination: '/?open=auth',
        permanent: false,
      },
      {
        source: '/order/:id/tracking',
        destination: '/orders/:id',
        permanent: false,
      },
      {
        source: '/order/:id',
        destination: '/orders/:id',
        permanent: false,
      },
      {
        source: '/offers',
        destination: '/categories',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
