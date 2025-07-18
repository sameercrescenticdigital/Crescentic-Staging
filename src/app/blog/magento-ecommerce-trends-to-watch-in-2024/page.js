import Blog3Banner from "@/app/components/blog3-section/blog3-banner/blog3banner";
import Blog3Section from "@/app/components/blog3-section/blog3section";
import React from "react";

export const metadata = {
  title:
    "Top Magento eCommerce Trends to Watch in 2024 for Smarter Online Selling",
  description:
    "Explore 2024’s top Magento eCommerce trends like PWAs, headless commerce, and voice shopping. Learn how to future-proof your store with expert insights.",
};

export default function BlogInner() {
  return (
    <>
      <Blog3Banner />
      <Blog3Section />
    </>
  );
}
