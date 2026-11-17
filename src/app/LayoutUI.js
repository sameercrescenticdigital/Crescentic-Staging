"use client";

import dynamic from "next/dynamic";
import BackgroundLazyLoader from "./BackgroundLazyLoader";
import FloatingButtons from "./components/global-components/floating-button/floatingButtons";
import Header from "./components/global-components/header/header";
import Footer from "./components/global-components/footer/footer";
import CursorDot from "./components/global-components/cusror-dot/cusrordot";
import AOSInitializer from "./components/global-components/AOSInitializer";

// const Header = dynamic(
//   () => import("./components/global-components/header/header"),
//   { ssr: false }
// );
// const Footer = dynamic(
//   () => import("./components/global-components/footer/footer"),
//   { ssr: false }
// );
// const AOSInitializer = dynamic(
//   () => import("./components/global-components/AOSInitializer"),
//   { ssr: false },
// );
// const CursorDot = dynamic(
//   () => import("./components/global-components/cusror-dot/cusrordot"),
//   { ssr: false },
// );

export default function LayoutUI({ children }) {
  return (
    <>
      <Header />
      <main className="main-wrapper">
        <BackgroundLazyLoader />
        <AOSInitializer />
        <CursorDot />
        <FloatingButtons />
        {children}
      </main>
      <Footer />
    </>
  );
}
