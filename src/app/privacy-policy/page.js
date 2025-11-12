import React from "react";
import PrivacyPolicyContent from "../components/privacy-policy/privacy-policy";
import BlogBodyEffect from "../components/blog/blog-body-effect";

export const metadata = {
  title: "Privacy Policy | Crescentic Digital",
  description:
    "Learn how Crescentic Digital handles your personal data with care, transparency, and legal compliance. Read our full privacy policy to understand our principles and practices.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/privacy-policy/",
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
