// "use client";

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
              src="/imgs/blog/card105-banner.png"
              width={630}
              height={394}
              alt="Hero Image"
              className="rounded-lg object-cover  w-full"
            />
          </div>

          {/* Right Column - Blog Details */}
          <div className="lg:w-1/2 w-full" data-aos="fade-left">
            <h2 className="text-white text-3xl font-bold mb-4">
           High-Impact Ecommerce Return Policy Turning Returns to Sales!
            </h2>
            <p className="text-white text-lg leading-relaxed mb-6">
            Online shopping makes returns unavoidable, and a clear ecommerce return policy helps customers feel confident from the start. Sometimes sizes feel wrong or expectations miss the mark, but what separates strong brands is how they respond, turning frustrating moments into calm experiences that leave shoppers feeling heard and valued.

            </p>
            <Link
              href="/blog/high-impact-ecommerce-return-policy-turning-returns-to-sales!"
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
