"use client";

import Image from "next/image";
import React from "react";

const LongSection2 = () => {
  return (
    <>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="w-full text-black">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              data-aos="fade-up"
            >
              Challenge
            </h2>

            {/* Paragraph 1 */}
            <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
              PitStopArabia needed a strong online store to handle many tire
              products and services across the UAE. Their old system couldn’t
              keep up with growing customer needs. They wanted an eCommerce
              platform that could manage large inventories, work fast, and give
              customers a smooth and simple shopping experience.
            </p>

            {/* Main Image */}
            <Image
              src="/imgs/case-study/cs5-img1.png"
              width={1300}
              height={900}
              alt="Hero Image"
              data-aos="fade-up"
              className="w-full h-auto object-cover rounded-xl mb-6"
            />

            {/* Paragraph 2 */}
            <p className="text-base md:text-lg mb-6" data-aos="fade-up">
              One big challenge was setting up smart filters so users could
              easily find the right tires. They also needed real-time stock
              updates, so customers only saw available products. Scheduling
              services like tire installation and balancing had to be quick and
              simple, with clear options for time and location choices.
            </p>

            {/* Paragraph 3 */}
            <p className="text-base md:text-lg mb-10" data-aos="fade-up">
              PitStopArabia also required support for multiple payment methods
              like cards, wallets, and cash on delivery. They wanted flexible
              delivery options for home, store pickup, or garage visits.
              Building a system that connected all these features smoothly
              helped boost customer trust, improve user experience, and grow
              their online tire business.
            </p>

            {/* Two-column Images */}
            <div
              className="flex flex-col md:flex-row md:items-start gap-8"
              data-aos="fade-up"
            >
              <div className="md:w-1/2 w-full">
                <Image
                  src="/imgs/case-study/cs5-img2.png"
                  width={640}
                  height={490}
                  alt="Hero Image"
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>
              <div className="md:w-1/2 w-full">
                <Image
                  src="/imgs/case-study/cs5-img3.png"
                  width={640}
                  height={490}
                  alt="Hero Image"
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LongSection2;
