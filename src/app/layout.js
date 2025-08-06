import { Outfit, Cairo } from "next/font/google";
import Script from "next/script";
import AOSInitializer from "./components/global-components/AOSInitializer";
import Header from "./components/global-components/header/header";
import Footer from "./components/global-components/footer/footer";
import CursorDot from "./components/global-components/cusror-dot/cusrordot";
import FloatingButtons from "./components/global-components/floating-button/floatingButtons";
import "./styles/globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

export const metadata = {
  title: " Innovation & Growth with Digital Transformation Consulting",
  description:
    "Accelerate growth with Crescentic Digital. From design to marketing & AI, our digital transformation solutions build smart strategies that drive real results.",
  keywords:
    "Digital Innovation,Digital Transformation Solutions,Digital Transformation Services,digital growth ,digital solutions,digital marketing,Graphic Designing,AI Solutions, Digital Transformation Consulting",
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "nze2SEf7LIoC4remgFHznvdEd6L7WI9Jk0kuWjNWL0I",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${outfit.variable} ${cairo.variable}`}
    >
      <body>
        {/* GTM Noscript Fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WJW97GNV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager Script */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WJW97GNV');
          `}
        </Script>

        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CMVSEDC2Z8"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CMVSEDC2Z8');
          `}
        </Script>

        {/* Sender.net Script */}
        <Script id="sender-init" strategy="afterInteractive">
          {`
            (function (s, e, n, d, er) {
              s['Sender'] = er;
              s[er] = s[er] || function () {
                (s[er].q = s[er].q || []).push(arguments)
              }, s[er].l = 1 * new Date();
              var a = e.createElement(n),
                  m = e.getElementsByTagName(n)[0];
              a.async = 1;
              a.src = d;
              m.parentNode.insertBefore(a, m)
            })(window, document, 'script', 'https://cdn.sender.net/accounts_resources/universal.js', 'sender');
            sender('1aca57c4a45118');
          `}
        </Script>

        {/* App Components */}
        <AOSInitializer />
        <CursorDot />
        <Header />
        <main className="main-wrapper">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
