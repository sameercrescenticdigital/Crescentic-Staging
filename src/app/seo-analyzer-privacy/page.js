import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import React from "react";
import SeoAnalyzerPrivacy from "../components/seo-analyzer-privacy/SeoAnalyzerPrivacy";
import BlogBodyEffect from "../components/blog/blog-body-effect";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/seo-analyzer-privacy" },
  title: "Crescentic SEO Analyzer Privacy Policy | Crescentic Digital",
  description:
    "Privacy practices for the Crescentic SEO Analyzer browser extension.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/seo-analyzer-privacy",
  },
};

export default function SeoAnalyzerPrivacyPage() {
  return (
    <>
      <BlogBodyEffect />
      <SeoAnalyzerPrivacy />
    </>
  );
}
