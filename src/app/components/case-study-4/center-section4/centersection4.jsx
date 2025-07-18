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

            {/* Paragraphs */}
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              Crescentic Digital built a fully custom website just for OLIONO.
              We created separate sections for their event services and real
              estate side, so visitors could easily explore both. Users found it
              easy to explore and comprehend OLIONO's whole variety of services
              because to the layout's simplicity and cleanliness.
            </p>
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              We guaranteed that the website functions flawlessly across PCs,
              tablets and phones. The design looks modern and loads fast. Clear
              call-to-action buttons were added across the site, helping
              visitors quickly get in touch, request services, or book
              appointments without confusion or delay.
            </p>
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              To keep things simple for OLIONO, we built a custom content
              management system (CMS). This allows their team to easily update
              listings, add event photos, and post updates anytime—no technical
              skills needed. The site is now a strong tool for building trust,
              getting leads, and growing their brand online.
            </p>

            {/* Responsive Video Embed */}
            <div
              className="relative w-full pb-[56.25%] mb-8"
              data-aos="fade-up"
            >
              <video
                controls
                className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
              >
                <source src="/videos/oliono.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Final Paragraph */}
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              To support growth, we added lead capture forms and strong
              calls-to-action. The site’s navigation is simple and seamless,
              helping visitors move around without confusion. All these features
              were added to improve conversions, turning more visitors into
              leads. The final result is a powerful website that helps
              Personafyed grow faster.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection3;
