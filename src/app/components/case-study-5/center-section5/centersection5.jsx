"use client";

import Image from "next/image";
import React from "react";

const CenterSection3 = () => {
  return (
    <>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="w-full text-center text-black">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              data-aos="fade-up"
            >
              Solution
            </h2>

            {/* Paragraph 1 */}
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              Crescentic Digital created a powerful online store using Magento
              for PitStopArabia. It was custom-built to handle their wide range
              of tires and services. The platform made it easy for users to
              search for tires by vehicle, brand, or size, giving them a smooth
              and fast experience.
            </p>

            {/* Paragraph 2 */}
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              We added real-time stock updates and dynamic pricing, so customers
              always saw correct details. The system helped avoid out-of-stock
              issues and pricing confusion. This kept the shopping process easy
              and clear. It also allowed PitStopArabia’s team to manage
              thousands of products quickly without delays or errors in updates.
            </p>

            {/* Video Embed */}
            <div
              className="relative w-full pb-[56.25%] mb-8"
              data-aos="fade-up"
            >
              <video
                controls
                className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
              >
                <source src="/videos/Pitstoparabia.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Paragraph 3 */}
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              The solution also supported multiple vendors and service locations
              across the UAE. Customers could book services at their chosen
              garage or location. We integrated several payment methods and
              flexible delivery options. The full system worked smoothly to
              improve speed, reliability, and overall user satisfaction for
              PitStopArabia’s growing business.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection3;
