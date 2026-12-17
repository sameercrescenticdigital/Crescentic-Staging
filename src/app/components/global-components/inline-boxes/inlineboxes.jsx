"use client";

import React from "react";
import Image from "next/image";

const InlineBoxes = ({
  heading = "Why Choose Crescentic Digital for Shopify Development?",
  paragraph = "We combine technical expertise, industry insight, and a client-first mindset to deliver high-performing Shopify solutions that scale with your business.",
  boxes = [],
}) => {
  return (
    <section className="text-gray-600 body-font bg-white">
      <div className="container px-5 py-16 mx-auto">
        <div className="text-center w-full mb-6" data-aos="fade-up">
          <h2 className="text-[30px] md:text-[40px] font-bold mb-4 text-black">{heading}</h2>
          <p className="text-lg text-black md:text-xl max-w-2xl mx-auto w-full text-center">
            {paragraph}
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:flex-wrap">
          <div className="p-4 w-full flex flex-col" data-aos="zoom-out-down">
            {boxes.map((box, index) => (
              <div
                key={index}
                className="flex rounded h-full border border-white bg-white/5 p-8 flex-col shadow-[0_8px_20px_rgba(234,88,12,0.5)] mb-5"
              >
                <div
                  className={`items-center mb-3 flex flex-col sm:flex-row gap-6 sm:gap-10 ${
                    box.reverse ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {box.image && (
                    <div className="w-auto">
                      <Image
                        width={200}
                        height={200}
                        src={box.image}
                        alt={box.title || "Box image"}
                        className="w-32 h-auto"
                      />
                    </div>
                  )}

                  <div className="flex-grow">
                    {box.number && (
                      <h5 className="mb-2 text-lg font-bold text-black">
                        {box.number}
                      </h5>
                    )}
                    <h3 className="text-black text-2xl title-font font-bold mb-2">
                      {box.title}
                    </h3>
                    <p className="text-black text-lg">{box.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InlineBoxes;
