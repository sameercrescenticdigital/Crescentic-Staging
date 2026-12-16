import { Outfit, Cairo } from "next/font/google";
import Script from "next/script";
import "./styles/globals.css";
import LayoutUI from "./LayoutUI";
import Footer from "./components/global-components/footer/footer";
import { sharedOpenGraph } from "./utils/sharedMetadata";

// Fonts minimal subsets
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// Cairo is only used for right-to-left (Arabic) pages, so don't preload it on
// every page; the browser downloads it only if an RTL page actually needs it.
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

// export const metadata = {
//   title: "Innovation & Growth with Digital Transformation Consulting",
//   description:
//     "Accelerate growth with Crescentic Digital. From design to marketing & AI, our digital transformation solutions build smart strategies that drive real results.",
//   alternates: {
//     canonical: "https://www.crescenticdigital.com/",
//   },
//   keywords:
//     "Digital Innovation,Digital Transformation Solutions,Digital Transformation Services,digital growth,digital solutions,digital marketing,Graphic Designing,AI Solutions, Digital Transformation Consulting",
//   icons: {
//     icon: "/favicon.ico",
//   },
//   verification: {
//     google: "nze2SEf7LIoC4remgFHznvdEd6L7WI9Jk0kuWjNWL0I",
//   },
// };

export const metadata = {
  metadataBase: new URL("https://www.crescenticdigital.com"),

  title: {
    default: "Crescentic Digital | Digital Transformation & E-Commerce Agency",
  },

  description:
    "Crescentic Digital builds custom web, mobile, AI, and e-commerce solutions that drive measurable business growth. Schedule a consultation today.",

  alternates: {
    canonical: "https://www.crescenticdigital.com/",
  },

  // keywords:
  //   "Digital Innovation, Digital Transformation Solutions, Digital Transformation Services, digital growth, digital solutions, digital marketing, Graphic Designing, AI Solutions, Digital Transformation Consulting",

  icons: {
    icon: "/favicon.ico",
  },

  verification: {
    google: "nze2SEf7LIoC4remgFHznvdEd6L7WI9Jk0kuWjNWL0I",
  },

  // Link previews (Slack, WhatsApp, LinkedIn, X, Facebook).
  // No title/description here on purpose: Next.js fills og:title,
  // og:description, twitter:title and twitter:description from each
  // page's own `metadata.title` / `metadata.description`, so every page
  // gets its own preview text instead of the home page's.
  // Pages set their own openGraph (with their own og:url) from
  // utils/sharedMetadata.js; this one is used by the home page.
  openGraph: {
    ...sharedOpenGraph,
    url: "https://www.crescenticdigital.com",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/imgs/crescentic-logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${outfit.variable} ${cairo.variable}`}
    >
      <head>
        {/*
          - Hero image: the home page now preloads an optimized version via
            next/image (priority). Pages that use stage-bg.png as a CSS
            background preload it themselves (herobanner / aboutcards).
          - Fonts: next/font self-hosts them, so no fonts.gstatic.com
            preconnect is needed.
          - Stripe: removed; no page on the site uses Stripe.js.
        */}

        {/* IMPORTANT: Inline JSON-LD so crawlers / AIOSEO detect schema immediately */}

        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Crescentic Digital",
                url:
                  metadata.alternates?.canonical ||
                  "https://www.crescenticdigital.com/",
                logo: "https://www.crescenticdigital.com/imgs/crescentic-logo.png",
                description: metadata.description,
                sameAs: [
                  "https://www.facebook.com/crescenticdigital1",
                  "https://www.instagram.com/crescenticdigital/",
                  "https://www.behance.net/CrescenticDigital",
                  "https://www.pinterest.com/crescentic_digital/",
                  "https://clutch.co/profile/crescentic-digital",
                  "https://salikahmed.com/",
                  "https://www.upwork.com/freelancers/~01a89323988bf869f9",
                ],
                contactPoint: [
                  {
                    "@type": "ContactPoint",
                    telephone: "+33633913816",
                    contactType: "customer service",
                    areaServed: "Global",
                    availableLanguage: ["en"],
                  },
                  {
                    "@type": "ContactPoint",
                    telephone: "+33633913816",
                    contactType: "sales",
                    email: "sales@crescenticdigital.com",
                    areaServed: "Global",
                    availableLanguage: ["en"],
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                url:
                  metadata.alternates?.canonical ||
                  "https://www.crescenticdigital.com/",
                name: metadata.title.default,
                description: metadata.description,
                publisher: {
                  "@type": "Organization",
                  name: "Crescentic Digital",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://www.crescenticdigital.com/imgs/crescentic-logo.png",
                  },
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item:
                      metadata.alternates?.canonical ||
                      "https://www.crescenticdigital.com/",
                  },
                ],
              },
            ]),
          }}
        />

        {/* Ahrefs Web Analytics (async: does not block page rendering) */}
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="lidAkaQBnhPasKs9HCsixQ"
          async
        ></script>

      </head>
      <body>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WJW97GNV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="gtm-noscript"
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WJW97GNV');`}
        </Script>


        {/* Layout UI (all client components) */}
        <LayoutUI footer={<Footer />}>{children}</LayoutUI>
      </body>
    </html>
  );
}
