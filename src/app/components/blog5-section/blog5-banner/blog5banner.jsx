"use client";

import Image from "next/image";
import React from "react";

const Blog5Banner = () => {
  return (
    <>
      <section className="bg-black pt-36 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end gap-10">
            {/* Left Column */}
            <div className="lg:w-2/3 text-white" data-aos="fade-up" >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Building a WordPress Website Using AI: A Step-by-Step Guide
              </h1>
              <p className="text-lg mb-8">
                Making a website used to seem like a complex process that
                involved coding, developing and optimizing.  But in today’s
                world, building a website has become easier than ever, thanks to
                powerful tools and smart platforms.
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
                  <p className="text-white font-medium mt-1">Sarah Alfredo</p>
                </div>
                <p className="text-white mt-2 sm:mt-0 text-base">Feb 03,2025</p>
                <ul>
                  <li className="text-white text-lg mt-2 sm:mt-0">
                    10 minutes read
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:w-1/3 text-end" data-aos="zoom-in-left">
              <Image
                src="/imgs/blogs/blog-5-img1.png"
                width={450}
                height={400}
                className="rounded object-cover w-full h-auto"
                alt="Banner Image"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog5Banner;
