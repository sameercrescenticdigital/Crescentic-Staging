import { Outfit } from "next/font/google";
import { Cairo } from "next/font/google";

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
  title: "Crescentic Digital | Custom Web, Shopify, Mobile App & AI Solutions",
  description:
    "Crescentic Digital is a results-driven tech partner offering web development, Shopify Solutions, mobile apps, AI integration, and digital strategy for businesses worldwide.",
  keywords:
    "web development agency,AI solutions,mobile app development,digital transformation,Crescentic Digital",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={`${outfit.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#000000" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href={`https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&family=Cairo:wght@400;700&display=swap`}
          rel="stylesheet"
        />
      </head>
      <body>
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
