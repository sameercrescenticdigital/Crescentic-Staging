import { NextResponse } from "next/server";

// Old WordPress feeds have no equivalent on the new site, e.g.
//   /blog/tag/best-ecommerce-platform-for-seo/feed/
//   /tag/best-ecommerce-homepages/feed/
//   /blog/best-ecommerce-platforms-for-clothing/feed/
// Answer them with 410 Gone so Google knows they were removed on purpose and
// stops crawling them. (Feeds that have a replacement are redirected in
// next.config.mjs instead; redirects run before this proxy.)
const OLD_FEED = /^\/(blog\/tag\/[^/]+|tag\/[^/]+|blog\/[^/]+)\/feed\/?$/;

export function proxy(request) {
  if (OLD_FEED.test(request.nextUrl.pathname)) {
    return new NextResponse("410 Gone: this page has been permanently removed.", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }
  return NextResponse.next();
}

// Run only on old feed URLs, so the rest of the site is untouched.
export const config = {
  matcher: [
    "/blog/tag/:tag/feed",
    "/blog/tag/:tag/feed/",
    "/tag/:tag/feed",
    "/tag/:tag/feed/",
    "/blog/:slug/feed",
    "/blog/:slug/feed/",
  ],
};
