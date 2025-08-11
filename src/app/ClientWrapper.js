"use client";

import dynamic from "next/dynamic";

const AOSInitializer = dynamic(() => import("./components/global-components/AOSInitializer"), { ssr: false });
const CursorDot = dynamic(() => import("./components/global-components/cusror-dot/cusrordot"), { ssr: false });
const FloatingButtons = dynamic(() => import("./components/global-components/floating-button/floatingButtons"), { ssr: false });

export default function ClientWrapper() {
  return (
    <>
      <AOSInitializer />
      <CursorDot />
      <FloatingButtons />
    </>
  );
}
