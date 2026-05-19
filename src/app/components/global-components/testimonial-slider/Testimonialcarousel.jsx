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
        <div className="max-w-7xl mx-auto px-4 md:px-4 pt-10 pb-16 max-md:pb-0">
          {/* Main Slider with 2 Carts */}
          <div ref={mainSliderRef} className="keen-slider md:h-[480px] rounded-lg overflow-hidden">

            {/* Cart 1 — Pierre Fabre Case Study */}
            <div className="keen-slider__slide md:h-full p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start md:h-full min-w-0 md:overflow-y-auto overflow-visible">

                {/* Left — Company Info */}
                <div data-aos="fade-right">
                  {/* Pierre Fabre Logo */}
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src="/imgs/testimonial/PF.png"
                      alt="Pierre Fabre"
                      width={40}
                      height={40}
                      loading="lazy"
                      className="object-contain"
                    />
                  </div>

                  {/* Tag */}
                  <p className="text-xs tracking-widest uppercase text-gray-800 mb-1 text-[9px]">
                    Laboratoires
                  </p>
                  <p className="text-xs font-bold tracking-widest uppercase text-gray-700 mb-2">
                    Long-Term Partnership
                  </p>

                  {/* Heading */}
                  <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-3 leading-tight">
                    10+ Years of Trusted Digital Partnership with Pierre Fabre USA
                  </h2>

                  {/* Description */}
                  <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
                    Pierre Fabre USA is the American subsidiary of the global French healthcare
                    and dermo-cosmetics group founded by Pierre Fabre. In the United States,
                    the company focuses primarily on dermatology-driven skincare and specialty
                    pharmaceuticals, bringing science-backed French formulations to the U.S. market.
                  </p>

                  {/* Brand Logos */}
                  <div className="flex flex-wrap items-center gap-2 md:gap-4">
                    <Image src="/imgs/testimonial/avene.png" alt="Avène" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                    <Image src="/imgs/testimonial/ducray.png" alt="Ducray" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                    <Image src="/imgs/testimonial/Klorane.png" alt="Klorane" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                    <Image src="/imgs/testimonial/Furterer.png" alt="Furterer" width={70} height={30} loading="lazy" className="object-contain w-[60px] md:w-[90px]" />
                  </div>
                </div>

                {/* Right — Testimonial Card */}
                <div data-aos="fade-left">
                  <div className="border border-gray-200 rounded-2xl p-1.5 md:p-8 shadow-sm">
                    {/* Stars */}
                    <div className="flex justify-center max-md:gap-0.5 max-md:mb-2 gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-6 h-6 max-md:w-3.5 max-md:h-3.5 text-orange-500 fill-orange-500" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-center text-gray-700 max-md:text-xs text-base leading-relaxed max-md:mb-3 mb-6">
                      Thanks to Crescentic Digital&apos;s efforts, the client has grown and maintained
                      a high-converting eight-figure DTC and B2B e-commerce business with no meaningful
                      downtime over ten years. Crescentic Digital communicates clearly and is proactive.
                      The team&apos;s technical expertise is commendable.
                    </p>

                    {/* Person */}
                    <div className="flex flex-col items-center max-md:gap-1 gap-2">
                      <Image
                        src="/imgs/testimonial/JF.png"
                        alt="Jeffrey Petrosillo"
                        width={64}
                        height={64}
                        loading="lazy"
                        className="rounded-full object-cover max-md:w-10 max-md:h-10 w-16 h-16 border-2 border-gray-200"
                      />
                      <p className="max-md:text-xs font-bold text-gray-900">Jeffrey Petrosillo</p>
                      <p className="max-md:text-xs text-sm text-gray-500">CCO E-Commerce, Pierre Fabre</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Cart 2 — Existing Testimonial Content with Nested Slider */}
            <div className="keen-slider__slide md:h-full p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start md:h-full min-w-0 md:overflow-y-auto overflow-visible">
                {/* Left Text */}
                <div data-aos="fade-right" className="md:h-full md:overflow-y-auto overflow-visible">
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
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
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
                <div data-aos="fade-left" className="flex flex-col min-w-0 pb-0">
                  <div className="relative">
                    {/* Left Arrow — sits on top of slider left edge */}
                    <button
                      onClick={() => instanceRef.current?.prev()}
                      className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-gray-500 text-white hover:bg-orange-500 transition md:hidden"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>

                    <div ref={sliderRef} className="keen-slider h-[220px] md:h-[340px] rounded-lg overflow-hidden mx-auto">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="keen-slider__slide h-full flex justify-center items-center">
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

                    {/* Right Arrow — sits on top of slider right edge */}
                    <button
                      onClick={() => instanceRef.current?.next()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-gray-500 text-white hover:bg-orange-500 transition md:hidden"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Desktop arrows — below slider, hidden on mobile */}
                  <div className="hidden md:flex justify-center gap-4 mt-4">
                    <button
                      onClick={() => instanceRef.current?.prev()}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-500 text-white hover:bg-orange-500 hover:text-white transition"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => instanceRef.current?.next()}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-500 text-white hover:bg-orange-500 hover:text-white transition"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Slider Arrows */}
          <div className="flex justify-center gap-4 mt-2 md:mt-8">
            <button
              onClick={() => {
                if (mainCurrentSlide > 0) {
                  mainInstanceRef.current?.prev();
                }
              }}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition ${mainCurrentSlide === 0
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
              className={`w-10 h-10 flex items-center justify-center rounded-full transition ${mainCurrentSlide === 1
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
