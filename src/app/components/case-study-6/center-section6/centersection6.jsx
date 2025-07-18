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
              Crescentic Digital built a powerful eCommerce store using Magento,
              made just for RF Salon B2B needs. It included features designed to
              help salon owners, wholesalers, and distributors shop with ease.
              The platform was fully customized to handle large orders, special
              pricing, and smooth shopping experiences for professional buyers.
            </p>

            {/* Paragraph 2 */}
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              One major upgrade was adding tiered pricing based on each buyer’s
              role. Whether they were a small salon or a big distributor, they
              could see prices made just for them. This helped RF Salon build
              stronger relationships by offering better deals to high-volume
              clients and repeat customers without manual price changes.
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
                <source src="/videos/R-F-Salons.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Paragraph 3 */}
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              The platform also included tools for fast bulk ordering and easy
              repeat purchases. New business clients had to go through a simple
              approval process before buying, keeping the store private and
              secure. All features worked together to give RF Salon a smooth,
              scalable system that was ready for future growth.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection3;
