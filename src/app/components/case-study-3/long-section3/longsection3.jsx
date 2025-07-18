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

            {/* Paragraph */}
            <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
              Personafyed wanted a new website that looked modern and worked
              fast. Their old site couldn’t keep up with their event technology
              services. They needed a custom design to show off what their tools
              could do. The goal was to make a strong first impression for both
              businesses and customers.
            </p>

            {/* Image 1 */}
            <Image
              src="/imgs/case-study/cs3-img1.png"
              width={1300}
              height={900}
              alt="Hero Image"
              data-aos="fade-up"
              className="w-full h-auto object-cover rounded-xl mb-6"
            />

            {/* Paragraphs */}
            <p className="text-base md:text-lg mb-6" data-aos="fade-up">
              We built a high-performance website that fit Personafyed’s brand
              and needs. The new site highlights all key product features with
              clean visuals and easy navigation. We also added lead generation
              tools like contact forms and CTAs. These help turn visitors into
              leads and support their marketing and sales efforts.
            </p>
            <p className="text-base md:text-lg mb-10" data-aos="fade-up">
              Now, Personafyed’s website clearly shows the value of their
              services to both B2B and B2C users. It explains how their tools
              work and why they matter. The site loads quickly, looks great on
              all devices, and brings in more leads. It’s a strong digital
              foundation for their growing business.
            </p>

            {/* Two Column Images */}
            <div
              className="flex flex-col md:flex-row md:items-start gap-8"
              data-aos="fade-up"
            >
              <div className="md:w-1/2 w-full">
                <Image
                  src="/imgs/case-study/cs3-img2.png"
                  width={640}
                  height={490}
                  alt="Hero Image"
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>
              <div className="md:w-1/2 w-full">
                <Image
                  src="/imgs/case-study/cs3-img3.png"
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
