import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const isProduction = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = withBundleAnalyzer({
  output: "standalone",

  images: {
    // Serve optimized images as AVIF (smallest) with WebP fallback
    formats: ["image/avif", "image/webp"],

    // Default image compression quality
    // Lower values mean smaller files
    qualities: [60, 70, 75, 80],

    // Cache optimized images
    minimumCacheTTL: 31536000,
  },

  productionBrowserSourceMaps: false,

  reactStrictMode: true,

  experimental: {
    scrollRestoration: true,
    // Put the (small) site CSS directly into the HTML instead of separate
    // render-blocking .css requests. Looks exactly the same, paints sooner.
    inlineCss: true,
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "crescenticdigital.com",
          },
        ],
        destination: "https://www.crescenticdigital.com/:path*",
        permanent: true,
      },
    ];
  },

  async headers() {
    const productionCacheHeaders = isProduction
      ? [
          {
            source: "/:all*(png|jpg|jpeg|gif|svg|webp|avif|ico|mp4|webm|woff|woff2)",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
              },
              {
                key: "Expires",
                value: new Date(Date.now() + 31536000000).toUTCString(),
              },
            ],
          },
        ]
      : [];

    return [
      ...productionCacheHeaders,
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "geolocation=(), camera=(), microphone=()",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
});

export default nextConfig;
