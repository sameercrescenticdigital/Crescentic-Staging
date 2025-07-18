import Blog8Banner from "@/app/components/blog8-section/blog8-banner/blog8banner";
import Blog8Section from "@/app/components/blog8-section/blog8section";
import React from "react";

export const metadata = {
  title: "How Digital Marketing Shapes eCommerce Business in 2025",
  description:
    "Discover how digital marketing drives growth for eCommerce businesses, from B2B and B2C strategies to essential tools like SEO, content and social media.",
};

export default function BlogInner() {
  return (
    <>
      <Blog8Banner />
      <Blog8Section />
    </>
  );
}
