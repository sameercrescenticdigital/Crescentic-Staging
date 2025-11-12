// import BlogBanner from "./blog-banner/blogbanner";

import React from "react";
import CasestudyBanner from "../components/main-case/maincsbanner";
export const metadata = {
  title: " Success Stories | Case Studies by Crescentic Digital",
  description:
    "Discover how Crescentic Digital has helped global brands with scalable digital solutions through real-life case studies and proven ROI.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/",
  },
  keywords: [
    "case studies",
    " Crescentic Digital projects",
    "client success",
    "digital transformation results",
    "proven ROI",
  ],
};

export default function CasestudyPage() {
  return (
    <>
      <CasestudyBanner />
    </>
  );
}
