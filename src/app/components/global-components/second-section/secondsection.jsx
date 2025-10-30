"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const Secondsection = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          {/* Left Column - Image & Heading */}
          <div className="lg:w-1/2 w-full" data-aos="fade-right">
            <h2 className="text-white text-4xl font-bold mb-6">
              Spotlight on Our Latest Blog
            </h2>
            <Image
              src="/imgs/blog/image_360-5.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover  w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
              Future of SEO: How Generative Search Redefines Visibility
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
              Ever noticed how search engines seem to know exactly what you
              want? That’s because generative search is transforming how people
              find information online. By using advanced AI to understand
              context and intent, it delivers results that feel personal and
              relevant, making every online exper.ience faster, smarter, and far
              more enjoyable for users.
            </p>
            <Link
              href="/blog/future-of-seo-how-generative-search-redefines-visibility"
              className="inline-block bg-transparent text-white border hover:border-orange-600 hover:bg-orange-600 transition px-6 py-3 rounded-full font-medium"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Secondsection;
