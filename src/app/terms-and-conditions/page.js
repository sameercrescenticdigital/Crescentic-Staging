import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import React from "react";
import TermsAndConditionsContent from "../components/terms-and-conditions/terms-and-conditions";
import BlogBodyEffect from "../components/blog/blog-body-effect";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/terms-and-conditions" },
  title: "Terms and Conditions | Crescentic Digital",
  description:
    "Read the Terms and Conditions for using Crescentic Digital’s website and services. Understand your rights, responsibilities, and our commitments.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/terms-and-conditions",
  },
  keywords: [
    "Terms and Conditions",
    "Crescentic Digital",
    "legal",
    "user agreement",
    "website terms",
  ],
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <BlogBodyEffect />
      <TermsAndConditionsContent />
    </>
  );
}
