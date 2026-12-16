import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
// import BlogBanner from "./blog-banner/blogbanner";

import BlogBodyEffect from "../components/blog/blog-body-effect";
import React from "react";
import BlogBanner from "../components/global-components/blog-banner/blogbanner";
import Secondsection from "../components/global-components/second-section/secondsection";
import BlogCards from "../components/blog/blog-sec-cards/allblogs";


export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/blog" },
  title: " Insights & Trends | Crescentic Digital Blog",
  description:
    "Stay ahead with Crescentic Digital’s blog—featuring the latest insights in web development, digital marketing, AI, and tech innovation.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/blog",
  },
  keywords: [
    "digital trends",
    "tech blog",
    "Crescentic insights",
    "AI development",
    "digital marketing blog",
  ],
};

export default function BlogPage() {
  return (
    <>
      <BlogBanner />
      <BlogBodyEffect />
      <Secondsection />
       <BlogCards />

    </>
  );
}
