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
              Crescentic Digital created a custom Magento B2B store just for
              dermatologists, pharmacies, and clinics. The platform was designed
              to handle the unique needs of the skincare industry. It offered
              professional pricing and product catalogs based on customer
              groups, making it easier to manage different buyer types.
            </p>

            {/* Paragraph 2 */}
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              The system included an approval process for account creation,
              ensuring only verified medical professionals could register. This
              added security and trust to the platform. It helped AveneDerm
              maintain control over who could buy products and access special
              pricing, keeping their business reliable and professional.
            </p>

            {/* Video */}
            <div
              className="relative w-full pb-[56.25%] mb-8"
              data-aos="fade-up"
            >
              <video
                controls
                className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
              >
                <source src="/videos/Avene-derms.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Paragraph 3 */}
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              Real-time inventory updates were linked to the ordering system, so
              customers always saw accurate stock levels. This prevented order
              delays and backorders. The platform made bulk ordering smooth and
              efficient, improving the buying experience for busy clinics and
              pharmacies by saving time and avoiding errors.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection3;
