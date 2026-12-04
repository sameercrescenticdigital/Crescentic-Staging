import { NextResponse } from "next/server";

// Old WordPress tag feeds (e.g. /blog/tag/best-ecommerce-platform-for-beginners/feed/)
// have no equivalent on the new site. Answer them with 410 Gone so Google
// knows they were removed on purpose and stops crawling them.
const OLD_TAG_FEED = /^\/blog\/tag\/[^/]+\/feed\/?$/;

export function proxy(request) {
  if (OLD_TAG_FEED.test(request.nextUrl.pathname)) {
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

// Run only on old tag-feed URLs, so the rest of the site is untouched.
export const config = {
  matcher: ["/blog/tag/:tag/feed", "/blog/tag/:tag/feed/"],
};
