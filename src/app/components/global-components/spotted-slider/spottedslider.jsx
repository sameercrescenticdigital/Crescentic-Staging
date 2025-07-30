"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const sliderImages = [
  { src: "/imgs/spotted-slider/technology1.png", alt: "Brands" },
  { src: "/imgs/spotted-slider/technology2.png", alt: "Brands" },
  { src: "/imgs/spotted-slider/technology3.png", alt: "Brands" },
  { src: "/imgs/spotted-slider/technology4.png", alt: "Brands" },
  { src: "/imgs/spotted-slider/technology5.png", alt: "Brands" },
  { src: "/imgs/spotted-slider/technology6.png", alt: "Brands" },
  { src: "/imgs/spotted-slider/technology7.png", alt: "Brands" },
];

const Slider = () => {
  const [sliderRef, sliderInstance] = useKeenSlider({
    loop: true,
    renderMode: "performance",
    mode: "snap",
    slides: {
      perView: 7,
      spacing: 50,
    },
    breakpoints: {
      "(max-width: 1024px)": {
        slides: {
          perView: 4,
          spacing: 40,
        },
      },
      "(max-width: 767px)": {
        slides: {
          perView: 2,
          spacing: 30,
        },
      },
    },
  });

  useEffect(() => {
    let interval;
    if (sliderInstance.current) {
      interval = setInterval(() => {
        sliderInstance.current?.next();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [sliderInstance]);

  return (
    <section
      className="py-20"
      style={{
        backgroundImage: "url('/imgs/spotted-slider/spotted-bg.png')",
      }}
    >
      <div
        className="max-w-7xl mx-auto px-4"
        style={{ backgroundImage: "url('/imgs/bg-placeholder.png')" }}
      >
        <div
          className="mb-10 lg:w-[32rem] mx-auto text-center"
          data-aos="flip-up"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white text-center">
            Our Go-To Tools for Digital Success
          </h2>
          <p className="text-lg md:text-xl text-white mt-4  text-center">
            We use modern, scalable technologies to build fast, reliable
            solutions that perform flawlessly and grow with your business.
          </p>
        </div>
        <div ref={sliderRef} className="keen-slider">
          {sliderImages.map((item, index) => (
            <div
              key={index}
              className="keen-slider__slide flex items-center justify-center"
            >
              <div className="p-2 hover:scale-105 transition-transform duration-300">
                <Image
                  alt={item.alt}
                  loading="lazy"
                  width={160}
                  height={160}
                  src={item.src} // ✅ Fixed path
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slider;
