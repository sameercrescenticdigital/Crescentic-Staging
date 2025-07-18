import Blog9Banner from "@/app/components/blog9-section/blog9-banner/blog9banner";
import Blog9Section from "@/app/components/blog9-section/blog9section";
import React from "react";

export const metadata = {
  title: "How Social Media Improves Customer Retention and Brand Loyalty",
  description:
    "Discover how social media boosts brand visibility, builds customer relationships and drives ongoing retention through engagement, loyalty programs, and UGC.",
};

export default function BlogInner() {
  return (
    <>
      <Blog9Banner />
      <Blog9Section />
    </>
  );
}
