"use client";

import React, { useState, useEffect } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Link from "next/link";
import Image from "next/image";

const TestimonialCarousel = ({ bgColor = "bg-white", textColor = "text-black" }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderRef, instanceRef] = useKeenSlider({
    loop: false,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  // // Autoplay every 10 seconds
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     instanceRef.current?.next();
  //   },5000000000);
  //   return () => clearInterval(interval);
  // }, [instanceRef]);

  return (
    <section className={`${bgColor} ${textColor} py-16`}>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Text Content */}
        <div data-aos="fade-right">
          <div className="flex items-center gap-2 mb-3">
            <Image
              src="/imgs/testimonial/dot-bullet.png"
              alt="Icon"
              width={10}
              height={10}
              loading="lazy"
            />
            <h4 className="text-2xl font-semibold">
              What Our Clients Say
            </h4>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Client Success Is Our Greatest Reward
          </h2>

          <p className="text-lg leading-relaxed">
            At Crescentic Digital, our work is defined by the impact we make.
            From startups to enterprises, we’ve helped businesses streamline,
            scale, and succeed through tailored digital solutions. Our client
            partnerships are built on trust, transparency, and measurable
            results.
          </p>

          <div className="mt-6">
            <Link
              href="/contact#contact-section"
              className="bg-white text-gray-500 border border-gray-500 px-6 py-3 rounded-full font-semibold hover:border hover:border-orange-500 hover:text-white hover:bg-orange-500 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right Slider */}
        <div data-aos="fade-left">
          <div
            ref={sliderRef}
            className="keen-slider rounded-lg overflow-hidden"
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="keen-slider__slide flex justify-center items-center p-5"
              >
                <Image
                  src={`/imgs/testimonial/person-${i}.png`}
                  alt={`Person ${i}`}
                  width={500}
                  loading="lazy"
                  height={500}
                  className="w-full h-auto object-contain border border-black rounded-lg"
                />
              </div>
            ))}
          </div>

          {/* Arrows */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => instanceRef.current?.prev()}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-500 text-white hover:bg-orange-500 hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => instanceRef.current?.next()}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-500 text-white hover:bg-orange-500 hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
