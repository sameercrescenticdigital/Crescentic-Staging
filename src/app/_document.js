// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Inline Critical CSS */}
        <style>{`
          /* Critical CSS for above-the-fold content */
          body { margin: 0; font-family: sans-serif; }
          header, .hero { display: block; }
          /* Add more critical styles for your hero section / header */
        `}</style>

        {/* Preload main CSS asynchronously */}
        <link
          rel="preload"
          href="/_next/static/chunks/0a6ff56d9459c219.css"
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        />
        <noscript>
          <link rel="stylesheet" href="/_next/static/chunks/0a6ff56d9459c219.css" />
        </noscript>

        <link
          rel="preload"
          href="/_next/static/chunks/fe14f49d8d3e443d.css"
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        />
        <noscript>
          <link rel="stylesheet" href="/_next/static/chunks/fe14f49d8d3e443d.css" />
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
