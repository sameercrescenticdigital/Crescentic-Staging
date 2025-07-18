"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const Secondsection = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-end gap-10">
          {/* Left Column - Image & Heading */}
          <div className="lg:w-1/2 w-full" data-aos="fade-right">
            <h2 className="text-white text-4xl font-bold mb-6">
              Spotlight on Our Latest Blog
            </h2>
            <Image
              src="/imgs/blog/blog-main.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
              Will AI Replace SEO Content Writers in the Future?
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
              The question on many minds today: Will technology take over human
              writing jobs? Especially when it comes to digital marketing,
              people are wondering if tools can now do what once took hours of
              brainstorming, research, and writing.
            </p>
            <Link
              href="/blog/will-ai-replace-seo-content-writers-in-the-future"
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
