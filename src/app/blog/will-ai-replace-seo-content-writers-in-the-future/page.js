import Blog1Banner from "@/app/components/blog1-section/blog1-banner/blog1banner";
import Blog1Section from "@/app/components/blog1-section/blog1section";
import React from "react";

export const metadata = {
  title: "Will AI Replace SEO Content Writers? Here's the Truth in 2025",
  description:
    "Will AI replace SEO content writers? Discover why human creativity still matters and how smart tools plus skilled writers create the best content together.",
};

export default function BlogInner() {
  return (
    <>
      <Blog1Banner />
      <Blog1Section />
    </>
  );
}
