"use client";

import React from "react";
import Image from "next/image";

const CardsSection = ({
  sectionTitle = "Our Shopify Development Process",
  sectionParagraph = `A proven, collaborative approach to building high-performing Shopify
    stores crafted to match your brand, engage your audience, and grow
    your business.`,
  cards = [],
  backgroundImage = "/imgs/3d-bg-2.png",
}) => {
  return (
    <section
      className="text-gray-600 body-font bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="container px-5 py-16 mx-auto">
        {/* Section Heading */}
        <div
          className="flex flex-col text-center w-full mb-6"
          data-aos="fade-up"
        >
          <h2 className="text-5xl font-bold mb-4 text-white">{sectionTitle}</h2>
          <p className="text-lg text-white md:text-xl max-w-2xl mx-auto w-full text-center">
            {sectionParagraph}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-wrap">
          {cards.map((card, index) => (
            <div key={index} className="p-4 w-full sm:w-1/2 lg:w-1/3">
              {card.imageOnly ? (
                <div className="flex rounded-lg h-full overflow-hidden border-full border-white bg-white/5">
                  <Image
                    width={500}
                    height={500}
                    src={card.image}
                    alt={card.title || "Card Image"}
                    className="w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="flex rounded-lg h-full border border-white bg-white/5 p-8 flex-col"
                  data-aos="fade-up"
                  data-aos-anchor-placement="top-bottom"
                >
                  <div className="items-center mb-3">
                    <h5 className="mb-2 text-lg font-bold text-white">
                      {card.number}
                    </h5>
                    <h4 className="text-white text-2xl title-font font-bold">
                      {card.title}
                    </h4>
                  </div>
                  <div className="flex-grow">
                    <p className="text-white text-lg">{card.description}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardsSection;
