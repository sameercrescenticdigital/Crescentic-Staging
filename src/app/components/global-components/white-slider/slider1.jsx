"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const sliderImages = [
  { src: "/imgs/slider1/company1.avif", alt: "Brands" },
  { src: "/imgs/slider1/company2.avif", alt: "Brands" },
  { src: "/imgs/slider1/company3.avif", alt: "Brands" },
  { src: "/imgs/slider1/company4.avif", alt: "Brands" },
  { src: "/imgs/slider1/company5.avif", alt: "Brands" },
  { src: "/imgs/slider1/company6.avif", alt: "Brands" },
  { src: "/imgs/slider1/company7.avif", alt: "Brands" },
  { src: "/imgs/slider1/company8.avif", alt: "Brands" },
  { src: "/imgs/slider1/company9.avif", alt: "Brands" },
  { src: "/imgs/slider1/company10.avif", alt: "Brands" },
  { src: "/imgs/slider1/company11.png", alt: "Brands" },
  { src: "/imgs/slider1/company12.png", alt: "Brands" },
  { src: "/imgs/slider1/company13.png", alt: "Brands" },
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
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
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
