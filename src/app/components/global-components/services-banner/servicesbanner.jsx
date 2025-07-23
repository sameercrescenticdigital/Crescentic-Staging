"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const ServicesBanner = ({
  bgImage = "/imgs/contact/contact-bg.png",
  heading = "Let’s get in touch and make things happen.",
  paragraph = `Ready to connect? Just click the button below and fill out a short
form — we’ll get back to you shortly. Whether you have questions,
project ideas, or want to explore a collaboration, this is the best
way to reach us. Let’s build something great together.`,
  buttonText = "Let’s Get Started",
  buttonLink = "#contact-section",
  imageSrc = "/imgs/contact/contact-main.png",
  imageAlt = "Contact Image",
}) => {
  return (
    <section
      className="relative w-full overflow-hidden py-44 bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/90 z-10"></div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center text-white">
        {/* Text Section */}
        <div
          className="w-full md:w-1/2 mb-10 md:mb-0 transform translate-x-0"
          data-aos="zoom-in-right"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{heading}</h1>
          <p className="text-lg md:text-xl max-w-2xl">{paragraph}</p>
          <Link
            href={buttonLink}
            className="inline-block bg-transparent border mt-6 border-white text-white px-6 py-3 rounded font-medium hover:bg-orange-600 hover:text-white hover:border-orange-600 transition"
          >
            {buttonText}
          </Link>
        </div>

        {/* Image Section */}
        {imageSrc && (
          <div
            className="w-full md:w-1/2 flex justify-center md:justify-end"
            data-aos="zoom-in-left"
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={300}
              height={300}
              className=""
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesBanner;
