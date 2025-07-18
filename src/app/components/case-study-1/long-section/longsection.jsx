"use client";

import Image from "next/image";
import React from "react";

const LongSection = () => {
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
              To simplify things for their clients, Salaam Takaful decided to
              digitize services. A mobile app was in development to help users
              manage their policies, claim insurances, or get support anytime
              they needed. People wouldn't have to go into the offices anymore
              and could seek assistance directly from their phones.
            </p>

            {/* Image */}
            <Image
              src="/imgs/case-study/cs1-img1.png"
              width={1300}
              height={900}
              alt="Hero Image"
              data-aos="fade-up"
              className="w-full h-auto object-cover rounded-xl mb-6"
            />

            {/* Paragraph */}
            <p className="text-base md:text-lg mb-10" data-aos="fade-up">
              The goal was customer satisfaction and time utility optimization.
              Salaam Takaful wanted to provide more control and ease to users by
              offering services through the mobile platform. Everything from
              updating policies to submitting claims could now be accomplished
              with a few taps, creating a more efficient, intelligent, and less
              intimidating insurance experience.
            </p>

            {/* Two Column Row */}
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              {/* Left Column (List) */}
              <div
                className="md:w-1/2 w-full bg-gray-100 p-6 rounded-xl"
                data-aos="fade-up"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  Key Solution Highlights
                </h3>
                <ul className="list-disc list-inside space-y-3 text-base md:text-lg">
                  <li>
                    Slow loading speed and crashes during app use affecting
                    smooth customer experience.
                  </li>
                  <li>
                    Risk of data leaks, hacking, or misuse of private customer
                    and financial information.
                  </li>
                  <li>
                    Duplicate claim entries, delays, and errors in the policy or
                    claim submission process.
                  </li>
                  <li>
                    Unresolved bugs and poor features due to lack of response to
                    user feedback.
                  </li>
                  <li>
                    Slow support replies through in-app chat, reducing user
                    trust and satisfaction.
                  </li>
                  <li>
                    Frequent downtimes or poor compatibility across devices
                    causing limited access or broken features.
                  </li>
                </ul>
              </div>

              {/* Right Column (Image) */}
              <div className="md:w-1/2 w-full" data-aos="fade-up">
                <Image
                  src="/imgs/case-study/cs1-img2.png"
                  width={640}
                  height={540}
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

export default LongSection;
