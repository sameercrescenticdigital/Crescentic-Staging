// Article structured data (JSON-LD) for blog posts and case studies.
// Renders only a <script> tag, so nothing changes on screen.
//
// Usage in a page (reads the page's own metadata):
//   <ArticleSchema meta={metadata} image="/imgs/blogs/banner.png" />
// Case studies pass type="Article"; blog posts default to "BlogPosting".

const SITE_URL = "https://www.crescenticdigital.com";

const organization = {
  "@type": "Organization",
  name: "Crescentic Digital",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/imgs/crescentic-logo.png`,
  },
};

// "/imgs/a b.png" -> "https://www.crescenticdigital.com/imgs/a%20b.png"
const absoluteUrl = (path) =>
  path.startsWith("http") ? path : `${SITE_URL}${encodeURI(path)}`;

export default function ArticleSchema({ meta, image, type = "BlogPosting" }) {
  // Page titles may end with " | Crescentic Digital"; the headline is just
  // the article's own title.
  const headline = String(meta.title || "")
    .replace(/\s*\|\s*Crescentic Digital\s*$/, "")
    .trim();
  const url = meta.alternates?.canonical;

  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    headline,
    description: String(meta.description || "").trim(),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(image && { image: [absoluteUrl(image)] }),
    author: organization,
    publisher: organization,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
