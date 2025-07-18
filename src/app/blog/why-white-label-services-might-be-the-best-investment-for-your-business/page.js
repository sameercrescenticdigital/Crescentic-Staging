import Blog10Banner from "@/app/components/blog10-section/blog10-banner/blog10banner";
import Blog10Section from "@/app/components/blog10-section/blog10section";
import React from "react";

export const metadata = {
  title: "Why White Label Services Are a Smart Investment for Business Growth",
  description:
    "Explore how white label services help businesses save costs, scale faster and expand offerings without investing in product development from scratch.",
};

export default function BlogInner() {
  return (
    <>
      <Blog10Banner />
      <Blog10Section />
    </>
  );
}
