import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import React from "react";
import PrivacyPolicyContent from "../components/privacy-policy/privacy-policy";
import BlogBodyEffect from "../components/blog/blog-body-effect";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/privacy-policy" },
  title: "Privacy Policy | Crescentic Digital",
  description:
    "Learn how Crescentic Digital handles your personal data with care, transparency, and legal compliance in our full privacy policy.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/privacy-policy",
  },
  keywords: [
    "Privacy Policy",
    "Crescentic Digital",
    "data protection",
    "user privacy",
    "secure data collection",
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <BlogBodyEffect />
      <PrivacyPolicyContent />
    </>
  );
}
