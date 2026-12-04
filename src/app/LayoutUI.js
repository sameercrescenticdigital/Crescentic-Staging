"use client";

import dynamic from "next/dynamic";
import BackgroundLazyLoader from "./BackgroundLazyLoader";
import FloatingButtons from "./components/global-components/floating-button/floatingButtons";
import Header from "./components/global-components/header/header";
import CursorDot from "./components/global-components/cusror-dot/cusrordot";
import AOSInitializer from "./components/global-components/AOSInitializer";
import LeadClickTracker from "./components/global-components/LeadClickTracker";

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

// The footer is passed in from the (server) root layout, so it is rendered
// as plain HTML and does not ship its code to the browser.
export default function LayoutUI({ children, footer }) {
  return (
    <>
      <Header />
      <main className="main-wrapper">
        <BackgroundLazyLoader />
        <AOSInitializer />
        <LeadClickTracker />
        <CursorDot />
        <FloatingButtons />
        {children}
      </main>
      {footer}
    </>
  );
}
