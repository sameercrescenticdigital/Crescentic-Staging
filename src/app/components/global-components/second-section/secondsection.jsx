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
              src="/imgs/blog/image_360-9.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover  w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
            How Visual Search is Transforming the Future of Online Shopping
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
            The way we shop online is changing, and visual search is at the forefront of this transformation. Instead of typing keywords, shoppers can now simply upload a photo to find similar products. This shift makes shopping faster and easier, creating a more intuitive, visual-driven experience. With this, customers enjoy a seamless, engaging journey, making online shopping feel more personal and efficient.

            </p>
            <Link
              href="/blog/how-visual-search-is-transforming-the-future-of-online-shopping"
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
