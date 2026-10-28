"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const sliderImages = [
  { src: "/imgs/NewBrand-logos/aio.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/avene.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/Drshayana.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/ducray.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/furtherer.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/IEP.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/xebex.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/Rupt.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/petwp.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/kolarane.avif", alt: "Brands" },
  { src: "/imgs/NewBrand-logos/issa-short2.avif", alt: "Brands" },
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
    const slider = sliderInstance.current;
    if (!slider) return;
    const interval = setInterval(() => {
      slider.next();
    }, 3000);
    return () => clearInterval(interval);
  }, [sliderInstance]);

  return (
    <section className="pb-10 pt-0">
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
                  src={item.src}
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
