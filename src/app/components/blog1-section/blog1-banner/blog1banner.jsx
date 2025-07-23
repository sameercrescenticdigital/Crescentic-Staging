"use client";

import React from "react";
import Image from "next/image";

const Blog1Banner = () => {
  return (
    <section className="bg-black pt-36 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-end gap-10">
          {/* Left Column */}
          <div className="lg:w-2/3 text-white" data-aos="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Will AI Replace SEO Content Writers in the Future?
            </h1>
            <p className="text-lg mb-8">
              The question on many minds today: Will technology take over human
              writing jobs? Especially when it comes to digital marketing,
              people are wondering if tools can now do what once took hours of
              brainstorming, research, and writing.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Image
                src="/imgs/cd-badge.png"
                width={120}
                height={120}
                className="rounded object-cover"
                alt="Author"
              />
              <div>
                <h6 className="text-white font-semibold">Written By</h6>
                <p className="text-white font-medium mt-1">
                  Warren Munger
                </p>
              </div>
              <p className="text-white mt-2 sm:mt-0 text-base">June 22, 2025</p>
              <ul>
                <li className="text-white text-lg mt-2 sm:mt-0">
                  5 minutes read
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:w-1/3 text-end" data-aos="zoom-in-left">
            <Image
              src="/imgs/blog-1-img1.png"
              width={450}
              height={400}
              className="rounded object-cover w-full h-auto"
              alt="Banner Image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog1Banner;
