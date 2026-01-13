/** @type {import('next').NextConfig} */
// Note: Next.js automatically loads .env files from the frontend directory
// To use root .env.dev, create a symlink: ln -s ../.env.dev frontend/.env.local
// Or copy it: cp ../.env.dev frontend/.env.local

const nextConfig = {
  reactStrictMode: true,

  // Skip type checking during build
  typescript: {
    ignoreBuildErrors: true,
  },

  // Disable static generation for dynamic pages
  output: 'standalone',

  // Performance optimizations
  compiler: {
    // Remove console logs in production
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  // Compression
  compress: true,

  // Production source maps for debugging (disable in production for smaller bundle)
  productionBrowserSourceMaps: false,

  // Experimental features for performance
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-popover',
      '@radix-ui/react-select',
      '@radix-ui/react-tabs',
      '@tiptap/react',
      '@tiptap/starter-kit',
      'lucide-react',
    ],
  },

  // Turbopack config (empty to silence warning - Turbopack has good defaults)
  turbopack: {},

  async rewrites() {
    const apiProtocol = process.env.NEXT_PUBLIC_API_PROTOCOL;
    const apiHost = process.env.NEXT_PUBLIC_API_HOST;
    const apiPort = process.env.NEXT_PUBLIC_API_PORT;

    if (!apiProtocol || !apiHost || !apiPort) {
      throw new Error('NEXT_PUBLIC_API_PROTOCOL, NEXT_PUBLIC_API_HOST, and NEXT_PUBLIC_API_PORT environment variables are required');
    }

    // Only include port if it's not standard (80 for http, 443 for https)
    let apiBaseUrl;
    if ((apiProtocol === 'http' && apiPort === '80') || (apiProtocol === 'https' && apiPort === '443')) {
      apiBaseUrl = `${apiProtocol}://${apiHost}`;
    } else {
      apiBaseUrl = `${apiProtocol}://${apiHost}:${apiPort}`;
    }

    return [
      {
        source: '/api/:path*',
        destination: apiBaseUrl + '/api/:path*',
      },
    ];
  },

  // Headers for caching and security
  async headers() {
    // Disable caching in development
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/:path*',
          headers: [
            {
              key: 'Cache-Control',
              value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
            },
            {
              key: 'Pragma',
              value: 'no-cache',
            },
            {
              key: 'Expires',
              value: '0',
            },
          ],
        },
      ];
    }
    
    // Production caching
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
