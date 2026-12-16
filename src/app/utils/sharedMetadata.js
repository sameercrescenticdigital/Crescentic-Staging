// Open Graph settings shared by every page (link previews on Facebook,
// LinkedIn, WhatsApp, Slack, X).
//
// Next.js replaces the layout's `openGraph` completely when a page sets its
// own, so pages spread this in and only add their own `url`:
//   openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/..." }
// og:title and og:description still come from each page's title/description.
export const sharedOpenGraph = {
  type: "website",
  siteName: "Crescentic Digital",
  images: ["/imgs/crescentic-logo.png"],
};
