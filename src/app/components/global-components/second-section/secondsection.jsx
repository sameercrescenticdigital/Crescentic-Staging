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
              src="/imgs/blog/image_360-4.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
              How Ongoing Website Maintenance Helps You Stay Competitive
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
              It’s very easy to overlook the importance of website maintenance,
              but if you want to stay ahead of the competition, you shouldn’t
              neglect it. Your site needs to be frequently updated, optimized,
              and monitored to keep it running smoothly, securely, and to keep
              users satisfied. This helps your business improve and keeps you
              from falling behind the competition. It helps you perform
              confidently.
            </p>
            <Link
              href="/blog/holiday-season-campaign-tips-to-prepare-your-shopify-store"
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
