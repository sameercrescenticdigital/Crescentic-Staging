import { Outfit, Cairo } from 'next/font/google'
import Script from 'next/script'
import './styles/globals.css'
import LayoutUI from './LayoutUI'

// Fonts — minimal subsets
const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap'
})
const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  display: 'swap'
})

export const metadata = {
  title: 'Innovation & Growth with Digital Transformation Consulting',
  description:
    'Accelerate growth with Crescentic Digital. From design to marketing & AI, our digital transformation solutions build smart strategies that drive real results.',
  alternates: {
    canonical: "https://crescenticdigital.com/",
  },
  keywords:
    'Digital Innovation,Digital Transformation Solutions,Digital Transformation Services,digital growth,digital solutions,digital marketing,Graphic Designing,AI Solutions, Digital Transformation Consulting',
  icons: {
    icon: '/favicon.ico'
  },
  verification: {
    google: 'nze2SEf7LIoC4remgFHznvdEd6L7WI9Jk0kuWjNWL0I'
  }
}

export default function RootLayout({ children }) {
  return (
    <html
      lang='en'
      dir='ltr'
      className={`${outfit.variable} ${cairo.variable}`}
    >
      <head>
        {/* Preload hero image */}
        <link rel='preload' as='image' href='/imgs/stage-bg.png' />
        {/* Preconnect fonts */}
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossOrigin=''
        />

        {/* IMPORTANT: Inline JSON-LD so crawlers / AIOSEO detect schema immediately */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Crescentic Digital",
                "url": metadata.alternates?.canonical || "https://crescenticdigital.com/",
                "logo": "https://crescenticdigital.com/imgs/crescentic-logo.png",
                "description": metadata.description,
                "sameAs": [
                  "https://www.facebook.com/crescenticdigital1",
                  "https://www.instagram.com/crescenticdigital/",
                  "https://www.behance.net/CrescenticDigital",
                  "https://www.pinterest.com/crescentic_digital/",
                  "https://clutch.co/profile/crescentic-digital",
                  "https://salikahmed.com/",
                  "https://www.upwork.com/freelancers/~01a89323988bf869f9"
                ],
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "telephone": "+15125739735",
                    "contactType": "customer service",
                    "areaServed": "Global",
                    "availableLanguage": ["en"]
                  },
                  {
                    "@type": "ContactPoint",
                    "telephone": "+15125739735",
                    "contactType": "sales",
                    "email": "sales@crescenticdigital.com",
                    "areaServed": "Global",
                    "availableLanguage": ["en"]
                  }
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "url": metadata.alternates?.canonical || "https://crescenticdigital.com/",
                "name": metadata.title,
                "description": metadata.description,
                "publisher": {
                  "@type": "Organization",
                  "name": "Crescentic Digital",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://crescenticdigital.com/imgs/crescentic-logo.png"
                  }
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": metadata.alternates?.canonical || "https://crescenticdigital.com/"
                  }
                ]
              }
            ])
          }}
        />


        {/* Open Graph / Twitter - defaults for site (override per page via page metadata) */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:type" content="website" />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content={metadata.alternates?.canonical || "https://crescenticdigital.com/"} />
        <meta property="og:image" content="https://crescenticdigital.com/imgs/crescentic-logo.png" />
        <meta property="og:site_name" content="Crescentic Digital" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content="https://crescenticdigital.com/imgs/crescentic-logo.png" />
      </head>
      <body>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src='https://www.googletagmanager.com/ns.html?id=GTM-WJW97GNV'
            height='0'
            width='0'
            style={{ display: 'none', visibility: 'hidden' }}
            title='gtm-noscript'
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script id='gtm-init' strategy='lazyOnload'>
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WJW97GNV');`}
        </Script>

        {/* Google Analytics */}
        <Script
          src='https://www.googletagmanager.com/gtag/js?id=G-CMVSEDC2Z8'
          strategy='lazyOnload'
        />
        <Script id='gtag-init' strategy='lazyOnload'>
          {`window.dataLayer=window.dataLayer||[];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CMVSEDC2Z8');`}
        </Script>

        {/* Sender.net */}
        <Script id='sender-init' strategy='lazyOnload'>
          {`(function(s,e,n,d,er){
            s['Sender']=er;s[er]=s[er]||function(){(s[er].q=s[er].q||[]).push(arguments)},
            s[er].l=1*new Date();var a=e.createElement(n),m=e.getElementsByTagName(n)[0];
            a.async=1;a.src=d;m.parentNode.insertBefore(a,m)
          })(window,document,'script','https://cdn.sender.net/accounts_resources/universal.js','sender');
            sender('1aca57c4a45118');`}
        </Script>

        {/* Layout UI (all client components) */}
        <LayoutUI>{children}</LayoutUI>

        {/* Lazy background video */}
        <Script id='lazy-video-loader' strategy='afterInteractive'>
          {`document.addEventListener('DOMContentLoaded', function(){
              const video = document.createElement('video');
              video.src = '/videos/optimized-video.mp4';
              video.autoplay = true;
              video.muted = true;
              video.loop = true;
              video.playsInline = true;
              video.className = 'video-bg';
              document.querySelector('.main-wrapper')?.prepend(video);
          });`}
        </Script>
      </body>
    </html>
  )
}
