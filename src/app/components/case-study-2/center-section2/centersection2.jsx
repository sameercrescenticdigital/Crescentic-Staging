"use client";

import Image from "next/image";
import React from "react";

const CenterSection = () => {
  return (
    <>
      <section className="bg-white py-20 pb-4">
        <div className="container mx-auto px-4">
          <div className="w-full text-center text-black">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold mb-6" data-aos="fade-up">Solution</h2>

            {/* Paragraphs */}
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              We built a comprehensive and intuitive course catalog, with every
              course having a descriptive landing page. Visitors have access to
              information about course topics, duration, benefits, and
              instructor author bio prior to enrollment. This enables learners
              to make informed decisions that best fits their skill level and
              aspirations.
            </p>
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              Streamlined enrollment means we integrate multiple online payment
              methods learners trust. Payments can be made with either a credit
              card or through a digital wallet of their choice. All transactions
              are handled in a fast and secure manner, allowing learners to
              concentrate on their studies instead of payment concerns.
            </p>
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              Every learner has access to their unique dashboard from where they
              can monitor and manage their courses. Learners can view completed
              lessons, gauge upcoming modules and revisit previously covered
              materials. This assists them in being organized, driven and fully
              in control of their entire learning experience.
            </p>

            {/* Responsive Video Embed */}
            <div className="relative w-full pb-[56.25%] mb-8" data-aos="fade-up">
              <video
                controls
                className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
              >
                <source src="/videos/Eskills-casestudy.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Final Paragraph */}
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              We constructed the site to manage high volumes of traffic without
              compromising speed. The website runs smoothly regardless of
              whether there are 10 or 10,000 students online. With lifetime
              access incorporated, students can return whenever they wish to
              refresh their knowledge, which positions Eskills Academy as a
              long-term educational partner.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection;
