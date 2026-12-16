import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const isProduction = process.env.NODE_ENV === "production";

// Pages whose URLs used "&" were renamed to use "and". These permanent (301)
// redirects send the old addresses (and their Google history) to the new ones.
const renamedAmpersandPages = [
  ["/blog/ai-for-businesses-importance-benefits-use-cases-&-its-future", "/blog/ai-for-businesses-importance-benefits-use-cases-and-its-future"],
  ["/blog/best-platforms-&-approaches-to-boost-b2b-lead-generation", "/blog/best-platforms-and-approaches-to-boost-b2b-lead-generation"],
  ["/blog/how-to-change-font-on-squarespace-&-add-custom-font", "/blog/how-to-change-font-on-squarespace-and-add-custom-font"],
  ["/blog/meet-gemini-ai-discover-whats-new-&-better-than-before", "/blog/meet-gemini-ai-discover-whats-new-and-better-than-before"],
  ["/blog/the-what-why-&-how-of-seo-vs-sem-for-your-brand", "/blog/the-what-why-and-how-of-seo-vs-sem-for-your-brand"],
  ["/blog/website-speed-optimization-techniques-building-fast-&-high-performance-websites", "/blog/website-speed-optimization-techniques-building-fast-and-high-performance-websites"],
  ["/services/ai-&-ml-solutions", "/services/ai-and-ml-solutions"],
  ["/services/maintenance-&-support", "/services/maintenance-and-support"],
  // Audit PDF: a space + "&" file name can't be served in production
  [
    "/pdf-audit-reports/Audit%20Report%20Riddles%20Jewelry%20Industry%20Gold&Diamond.pdf",
    "/pdf-audit-reports/Audit%20Report%20Riddles%20Jewelry%20Industry%20Gold%20and%20Diamond.pdf",
  ],
];

// Match both the plain "&" and the percent-encoded "%26" form of each old URL.
const ampersandRedirects = renamedAmpersandPages.flatMap(([oldPath, newPath]) =>
  [oldPath, oldPath.replaceAll("&", "%26")].map((source) => ({
    source,
    destination: newPath,
    permanent: true,
  }))
);

/** @type {import('next').NextConfig} */
const nextConfig = withBundleAnalyzer({
  output: "standalone",

  images: {
    // Serve optimized images as WebP only (no AVIF)
    formats: ["image/webp"],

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
      ...ampersandRedirects,
      // Case studies taken off the site (files kept in public/removed-pages)
      ...["eskills-academy", "oliono", "pitstop-arabia", "personafyed", "salam-takaful"].map((slug) => ({
        source: `/case-studies/${slug}`,
        destination: "/case-studies",
        permanent: true,
      })),
      // Blog slugs that had an old year in them, now year-free
      {
        source: "/blog/top-5-ui-design-tools-every-designer-should-try-in-2025",
        destination: "/blog/top-5-ui-design-tools-every-designer-should-try",
        permanent: true,
      },
      {
        source: "/blog/why-brands-choose-modern-b2b-ecommerce-solutions-in-2025",
        destination: "/blog/why-brands-choose-modern-b2b-ecommerce-solutions",
        permanent: true,
      },
      {
        source: "/blog/magento-ecommerce-trends-to-watch-in-2024",
        destination: "/blog/magento-ecommerce-trends-to-watch",
        permanent: true,
      },
      // Old service URLs from the previous site
      {
        source: "/wordpress-web-development",
        destination: "/services/wordpress-development",
        permanent: true,
      },
      {
        source: "/magento-development",
        destination: "/services/magento-development",
        permanent: true,
      },
      {
        source: "/shopify-theme-development",
        destination: "/services/shopify-development-services",
        permanent: true,
      },
      {
        source: "/search-engine-optimization",
        destination: "/services/search-engine-optimization",
        permanent: true,
      },
      {
        source: "/custom-web-portal",
        destination: "/services/web-portal-development",
        permanent: true,
      },
      // Broken blog URLs Google found with an extra "/blog/src/app" in them
      {
        source: "/blog/src/app/blog/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      // Cut-off blog URLs (404 in Search Console)
      {
        source: "/blog/ai-engineers-",
        destination: "/blog/ai-engineers-strategies-for-deploying-scalable-ai-systems",
        permanent: true,
      },
      {
        source: "/blog/next-gen-ui-",
        destination: "/blog/next-gen-ui-ux-tools-transforming-creative-design-workflows",
        permanent: true,
      },
      {
        source: "/services/natural-language-processing-service",
        destination: "/services/natural-language-processing",
        permanent: true,
      },
      {
        source: "/ai-video-production",
        destination: "/services/ai-video-production",
        permanent: true,
      },
      {
        source: "/ui-ux-designing",
        destination: "/services/ui-ux-design",
        permanent: true,
      },
      // Old URLs with no page on the new site (404 in Search Console),
      // sent to the closest relevant page
      {
        source: "/blog/tag/best-ecommerce-platform-for-beginners/feed",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/best-ecommerce-platform",
        destination: "/blog/top-reasons-to-choose-a-hybrid-b2b-and-b2c-ecommerce-platform",
        permanent: true,
      },
      {
        source: "/best-ecommerce-homepages",
        destination: "/services/custom-ecommerce-design-service",
        permanent: true,
      },
      {
        source: "/strategy-consulting",
        destination: "/services/ai-consulting-and-assessment-service",
        permanent: true,
      },
      {
        source: "/blog/beginners-guide-build-shopify-store",
        destination: "/services/shopify-development-services",
        permanent: true,
      },
      {
        source: "/services/shopify-development",
        destination: "/services/shopify-development-services",
        permanent: true,
      },
      {
        source: "/shopify-development",
        destination: "/services/shopify-development-services",
        permanent: true,
      },
      {
        // Old post that no longer exists: send to the closest Magento post
        source: "/blog/magento-vs-wordpress-the-ultimate-comparison",
        destination: "/blog/why-choose-magento-for-your-e-commerce-store",
        permanent: true,
      },
      // Old URLs still reported as 404 in Ahrefs (Dec 2026): send each to
      // the live page that replaced it.
      {
        // Posts used to live under /blogs/; they are now under /blog/
        source: "/blogs/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      ...[
        ["/about-us", "/about"],
        ["/contact-us", "/contact"],
        ["/portfolio", "/case-studies"],
        ["/wordpress-development", "/services/wordpress-development"],
        ["/shopware-development", "/services/shopware-development"],
        ["/magento-services", "/services/magento-development"],
        ["/mobile-app-development", "/services/android-app-development"],
        ["/app-development", "/services/android-app-development"],
        ["/services/ai-agent-development", "/services/ai-agent-development-service"],
        ["/services/ai-consulting-and-assessment", "/services/ai-consulting-and-assessment-service"],
        ["/services/custom-web-design", "/services/custom-web-design-service"],
        ["/services/b2c-ecommerce-development", "/services/b2c-development"],
        ["/services/custom-ecommerce-design-services", "/services/custom-ecommerce-design-service"],
        ["/services/figma-prototyping-services", "/services/figma-prototyping-service"],
        ["/services/machine-learning-development-services", "/services/machine-learning-development-service"],
        ["/services/mobile-ui-ux-design-services", "/services/mobile-ui-ux-design-service"],
        // Removed posts with no matching page: send to the home page
        ["/blog/tag/best-ecommerce-platform-for-clothing-sites", "/"],
        ["/blog/best-ecommerce-platforms-for-small-businesses", "/"],
        ["/blog/wix-vs-wordpress-key-differences-every-business-should-know", "/"],
        ["/blog/transform-online-presence-ecommerce-web-design-agency", "/"],
        ["/blog/6-financial-moves-to-reach-a-new-standard-for-ecommerce-platform", "/"],
        ["/blog/best-time-to-start-ecommerce-business", "/"],
        ["/blog/b2b-vs-b2c-marketing", "/"],
        ["/blog/magento-2-4-features-and-benefits-explained", "/"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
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
