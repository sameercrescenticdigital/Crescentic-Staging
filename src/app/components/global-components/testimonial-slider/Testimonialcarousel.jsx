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
    slides: {
      perView: 1,
      spacing: 0,
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  const [mainCurrentSlide, setMainCurrentSlide] = useState(0);
  const [mainSliderRef, mainInstanceRef] = useKeenSlider({
  loop: false,
  drag: false,
  slides: {
    perView: 1,
    spacing: 0,
  },
  slideChanged(slider) {
    setMainCurrentSlide(slider.track.details.rel);
  },
  animationEnded(slider) {
    if (slider.track.details.rel === 1) {
      instanceRef.current?.update();
    }
  },
});

  

  return (
    <>
    <style jsx>{`
      .keen-slider__slide {
        height: 100% !important;
      }
    `}</style>
    <section className={`${bgColor} ${textColor} py-16`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Slider with 2 Carts */}
        <div ref={mainSliderRef} className="keen-slider h-[480px] max-md:h-auto rounded-lg overflow-hidden">
          {/* Cart 1 — Outline Placeholder */}
          <div className="keen-slider__slide h-full max-md:h-auto">
            <div className="border-2 border-dashed border-gray-300 rounded-2xl h-full p-8 flex items-center justify-center">
            </div>
          </div>

            {/* Cart 2 — Existing Testimonial Content with Nested Slider */}
            <div className="keen-slider__slide h-full max-md:h-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start h-full min-w-0">
                {/* Left Text */}
                <div data-aos="fade-right" className="h-full overflow-y-auto">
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
                    From startups to enterprises, we&apos;ve helped businesses streamline,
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

                {/* Right Nested Person Slider */}
                <div data-aos="fade-left" className="flex flex-col min-w-0">
                  <div
                    ref={sliderRef}
                    className="keen-slider h-[340px] rounded-lg overflow-hidden max-w-[600px] mx-auto"
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="keen-slider__slide h-full flex justify-center items-center"
                      >
                        <div className="px-3 pt-2 pb-1 w-full h-full max-h-full">
                          <Image
                            src={`/imgs/testimonial/person-${i}.png`}
                            alt={`Person ${i}`}
                            width={100}
                            loading="lazy"
                            height={500}
                            className="max-h-full w-[100%] object-contain border border-black rounded-lg"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Nested Slider Arrows */}
                  <div className="flex justify-center gap-4 mt-2">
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
            </div>
          </div>

        {/* Main Slider Arrows */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => {
              if (mainCurrentSlide > 0) {
                mainInstanceRef.current?.prev();
              }
            }}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition ${
              mainCurrentSlide === 0
                ? "bg-gray-300 text-gray-400 cursor-not-allowed"
                : "bg-gray-500 text-white hover:bg-orange-500 hover:text-white"
            }`}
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
            onClick={() => {
              if (mainCurrentSlide < 1) {
                mainInstanceRef.current?.next();
              }
            }}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition ${
              mainCurrentSlide === 1
                ? "bg-gray-300 text-gray-400 cursor-not-allowed"
                : "bg-gray-500 text-white hover:bg-orange-500 hover:text-white"
            }`}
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
    </section>
    </>
  );
};

export default TestimonialCarousel;
