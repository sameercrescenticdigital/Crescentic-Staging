import bundleAnalyzer from '@next/bundle-analyzer'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true'
})

/** @type {import('next').NextConfig} */
const nextConfig = withBundleAnalyzer({
  // Reduce runtime memory usage
  output: 'standalone',

  // Disable server-side image optimization to save memory
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp']
  },

  // Avoid large source maps in production
  productionBrowserSourceMaps: false,

  // Strict mode helps detect issues
  reactStrictMode: true,

  experimental: {
    scrollRestoration: true
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'crescenticdigital.com' }],
        destination: 'https://www.crescenticdigital.com/:path*',
        permanent: true
      }
    ]
  },

  async headers() {
    return [
      {
        // Cache static Next.js build files
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // Cache images (JPG, PNG, SVG, GIF, WebP, AVIF, etc.)
        source: '/:all*(png|jpg|jpeg|gif|svg|webp|avif|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          },
          {
            key: 'Expires',
            value: new Date(Date.now() + 31536000000).toUTCString()
          }
        ]
      },
      {
        // Apply important security headers globally
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'geolocation=(), camera=(), microphone=()'
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-XSS-Protection', value: '1; mode=block' }
        ]
      }
    ]
  }
})

export default nextConfig
