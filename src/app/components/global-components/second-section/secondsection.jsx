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
              src="/imgs/blog/image_360-2.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
              Programmatic Campaign Tips to Win Big This Holiday Season
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
              The holiday season is one of the busiest periods for online
              shoppers, making it crucial to run effective campaigns. Brands
              need to plan ahead, focus on targeted messaging, and optimize
              their ads to stand out among competitors. With the right approach,
              businesses can boost conversions and increase brand visibility
              during this peak time.
            </p>
            <Link
              href="/blog/wix-vs-wordpress-key-differences-every-business-should-know"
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
