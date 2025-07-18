import Blog5Banner from "@/app/components/blog5-section/blog5-banner/blog5banner";
import Blog5Section from "@/app/components/blog5-section/blog5section";
import React from "react";

export const metadata = {
  title: "How to Make a WordPress Website Using AI: A Step-by-Step Guide",
  description:
    "Learn how to make a WordPress website fast using smart tools like Divi and AI assistants. A beginner-friendly guide from setup to launch with Crescentic Digital.",
};

export default function BlogInner() {
  return (
    <>
      <Blog5Banner />
      <Blog5Section />
    </>
  );
}
