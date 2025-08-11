// src/app/layout.js
import { Outfit, Cairo } from 'next/font/google'
import Script from 'next/script'
import dynamic from 'next/dynamic'
import './styles/globals.css'
import Header from './components/global-components/header/header'
import Footer from './components/global-components/footer/footer'
import ClientWrapper from './ClientWrapper'

// Load fonts with minimal blocking — only required subsets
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
  title: ' Innovation & Growth with Digital Transformation Consulting',
  description:
    'Accelerate growth with Crescentic Digital. From design to marketing & AI, our digital transformation solutions build smart strategies that drive real results.',
  keywords:
    'Digital Innovation,Digital Transformation Solutions,Digital Transformation Services,digital growth ,digital solutions,digital marketing,Graphic Designing,AI Solutions, Digital Transformation Consulting',
  icons: {
    icon: '/favicon.ico'
  },
  verification: {
    google: 'nze2SEf7LIoC4remgFHznvdEd6L7WI9Jk0kuWjNWL0I'
  }
}

export default function RootLayout ({ children }) {
  return (
    <html
      lang='en'
      dir='ltr'
      className={`${outfit.variable} ${cairo.variable}`}
    >
      <head>
        {/* Preload hero image for faster LCP */}
        <link rel='preload' as='image' href='/imgs/stage-bg.png' />
        {/* Preload fonts with crossorigin for better cache */}
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossOrigin=''
        />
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

        {/* Google Tag Manager — lazy load to avoid blocking */}
        <Script id='gtm-init' strategy='lazyOnload'>
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WJW97GNV');`}
        </Script>

        {/* Google Analytics — lazy load */}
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

        {/* Sender.net — load only after full page load */}
        <Script id='sender-init' strategy='lazyOnload'>
          {`(function(s,e,n,d,er){
            s['Sender']=er;s[er]=s[er]||function(){(s[er].q=s[er].q||[]).push(arguments)},
            s[er].l=1*new Date();var a=e.createElement(n),m=e.getElementsByTagName(n)[0];
            a.async=1;a.src=d;m.parentNode.insertBefore(a,m)
          })(window,document,'script','https://cdn.sender.net/accounts_resources/universal.js','sender');
            sender('1aca57c4a45118');`}
        </Script>

        <Header />

        <main className='main-wrapper'>
          <ClientWrapper />
          {children}
        </main>

        <Footer />

        {/* Lazy-load background video AFTER page is interactive */}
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
