import Blog2Banner from "@/app/components/blog2-section/blog2-banner/blog2banner";
import Blog2Section from "@/app/components/blog2-section/blog2section";
import React from "react";

export const metadata = {
  title: "Staff Augmentation: A Smarter Way to Scale Your Business",
  description:
    "Discover how staff augmentation helps growing businesses scale fast, stay agile, reduce costs, and access top global talent for short-term project needs.",
};

export default function BlogInner() {
  return <>
  <Blog2Banner />
  <Blog2Section />
  </>;
}
