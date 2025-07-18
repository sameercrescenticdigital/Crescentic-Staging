"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BlogBanner = () => {
  const pathname = usePathname();
  return (
    <>
      <section
        className="relative w-full overflow-hidden py-20 pt-40 bg-center bg-cover bg-no-repeat"
      >

        {/* Content */}
        <div
          className="relative z-20 flex flex-col justify-center text-center items-center text-white max-w-7xl mx-auto px-4"
          data-aos="fade-up"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Our Blogs
          </h2>
        </div>
      </section>
    </>
  );
};

export default BlogBanner;
