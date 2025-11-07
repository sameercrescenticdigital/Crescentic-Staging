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
              src="/imgs/blogs/blog70-1.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover  w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
              Accelerating Digital Growth Through Shopify Development
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
              If you're ready to boost your online business, shopify development
              is the game-changer you’ve been looking for. Imagine having a
              platform that not only helps you build a sleek, high-performing
              store but also grows with your business. Whether you're just
              starting out or scaling up, Shopify makes it easy to turn your
              ecommerce dreams into reality. Let's dive in and see how!
            </p>
            <Link
              href="/blog/accelerating-digital-growth-through-shopify-development"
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
