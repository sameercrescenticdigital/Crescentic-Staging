"use client";

import React, { useState, useEffect } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

import Link from "next/link";
import Image from "next/image";
import Testimonialcard from "../testimonial-card/Testimonialcard";

const TestimonialCarousel = ({
  bgColor = "bg-white",
  textColor = "text-black",
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderRef, instanceRef] = useKeenSlider(
    {
      loop: true,
      slides: {
        perView: 1,
        spacing: 0,
      },
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel);
      },
    },
    [],
  );

  const testimonialsData = [
    {
      name: "Jeffrey Petrosillo",
      role: "CCO E-Commerce, Pierre Fabre",
      rating: 5,
      review:
        "Crescentic Digital services stands out as an expert partner in the digital transformation space.",
      logo: "/imgs/NewBrand-logos/PIERRE_FABRE_LOGOTYPE_RVB_2.svg",
      logoAlt: "Pierre Fabre logo",
      website: "www.pierre-fabre.com",
    },
    // {
    //   name: "Hamza",
    //   role: "Digital Marketing Manager, AppnWeb Design",
    //   rating: 5,
    //   review: "Their overall performance was excellent.",
    //   logo: "/imgs/NewBrand-logos/appnweb-logo.webp", // No matching file
    //   logoAlt: "AppnWeb Design logo",
    //   website: "www.appnwebdesign.com",
    // },
    {
      name: "Noman Akhter",
      role: "CMO, Halo Digital",
      rating: 5,
      review:
        "What stood out the most was their deep understanding of both technical development and e-commerce strategy.",
      logo: "/imgs/NewBrand-logos/halo-logo.png", // No matching file
      logoAlt: "Halo Digital logo",
      website: "www.halodigital.co",
    },
    {
      name: "Sam Memon",
      role: "Engineering Manager, Tarmin, Inc.",
      rating: 5,
      review:
        "Their structured communication throughout the project ensured clarity and efficiency.",
      logo: "/imgs/NewBrand-logos/tarmin-logo-sm.webp", // No matching file
      logoAlt: "Tarmin, Inc. logo",
      website: "www.tarmin.com",
    },
    {
      name: "Aircon",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital was incredible to work with. He understood exactly what I needed, added his own creative touch, and delivered everything ahead of schedule.",
      logo: "/imgs/NewBrand-logos/aircon-bh-sm.webp", // No matching file
      logoAlt: "Aircon.bh logo",
    },
    {
      name: "All In One Digital Ltd.",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital is a fantastic team member and works hard at providing the best quality at a fair price. I look forward to working with Salik more in the future! Thank you for the claims form",
      logo: "/imgs/NewBrand-logos/aio.avif", // Mapped to aio.avif
      logoAlt: "All In One Digital logo",
    },
    {
      name: "ISSA Online",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital delivered an exceptional high-fidelity Shopify redesign with a strong CRO focus. The first draft was ready within 24 hours, and the attention to detail exceeded expectations. Highly recommended!",
      logo: "/imgs/NewBrand-logos/issa-short2.avif", // Mapped to issa-short 2.avif
      logoAlt: "ISSA Online logo",
    },
    {
      name: "RUPT",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital has been nothing short of incredible throughout a project that took longer than expected (through no fault of his). Incredibly knowledgeable, patient, and always replied quickly. Very satisfied with his work.",
      logo: "/imgs/NewBrand-logos/Rupt.avif", // Mapped to Rupt.avif
      logoAlt: "RUPT logo",
      website: "www.rupt.com",
    },
    {
      name: "Dr. Shayna",
      role: "",
      rating: 5,
      review:
        "I really enjoyed working with Crescentic Digital. He was easy to work with, communicated clearly, and delivered quality work.",
      logo: "/imgs/NewBrand-logos/Drshayana.avif", // Mapped to Drshayana.avif
      logoAlt: "Dr. Shayna logo",
    },
    {
      name: "Healthy Choice",
      role: "",
      rating: 5,
      review:
        "I've worked with Crescentic Digital multiple times now, and every single time the experience has been outstanding. This project was no different. His WordPress/WooCommerce skills are excellent, communication is clear, and he delivers exactly what's needed with great attention to detail.",
      logo: "/imgs/NewBrand-logos/healthy-choices-sm.webp", // No matching file
      logoAlt: "Healthy Choice logo",
    },
    // {
    //   name: "International Event Products (iep)",
    //   role: "",
    //   rating: 5,
    //   review:
    //     "Crescentic Digital quickly identified and resolved our Shopify shipping error at checkout. The fix was smooth, and our store is now running without issues. Great technical expertise and fast turnaround.",
    //   logo: "/imgs/NewBrand-logos/IEP.avif", // Mapped to IEP.avif
    //   logoAlt: "International Event Products logo",
    // },
    {
      name: "XEBEC",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital was a joy to work with. From the ease and speed of communication, to his ability to exceed our expectations on the project deliverable, we recommend him for any Shopify dev project (specifically, ours was tied to developing a private app).",
      logo: "/imgs/NewBrand-logos/xebex.avif", // Mapped to xebex.avif
      logoAlt: "XEBEC logo",
    },
    {
      name: "Pet Wish Pros",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital did a great job of accomplishing what we needed to fix issues with a website data migration.",
      logo: "/imgs/NewBrand-logos/petwp.avif", // Mapped to petwp.avif
      logoAlt: "Pet Wish Pros logo",
    },
    {
      name: "International Event Products (iep)",
      role: "",
      rating: 5,
      review:
        "Crescentic Digital did a great job fixing an issue in Shopify for us. His work was perfect and he didn't stop until we were satisfied!",
      logo: "/imgs/NewBrand-logos/IEP.avif", // Mapped to IEP.avif
      logoAlt: "International Event Products logo",
    },
    {
      name: "Jonathan Cadoch",
      role: "President, Boost One Mobile",
      rating: 5,
      review:
        "Great designer and developer. He is more than capable of handling any project. Highly recommended!",
      logo: "/imgs/NewBrand-logos/boost-logo.webp", // No matching file
      logoAlt: "Boost One Mobile logo",
      website: "www.boostonemobile.com",
    },
    // {
    //   name: "XEBEC Extend",
    //   role: "",
    //   rating: 5,
    //   review:
    //     "We had a great experience working with Crescentic Digital. Communication was fast and seamless, and they exceeded our expectations on the project deliverable. Our project involved a Custom Extend API Integration for Shopify Plus Bundles, and their expertise made the process smooth and efficient. We highly recommend them for Shopify Plus development and advanced integrations.",
    //   logo: "/imgs/NewBrand-logos/xebex.avif", // Mapped to xebex.avif
    //   logoAlt: "XEBEC logo",
    // },
    {
      name: "Luke Howell",
      role: "Co-Owner, AdMotive",
      rating: 5,
      review:
        "They are amazing to work with and is very skilled and talented! Great communication and would work with again.",
      logo: "/imgs/NewBrand-logos/admotive-logo.webp", // No matching file
      logoAlt: "AdMotive logo",
      website: "wwwadmotivedetailing.com",
    },
    {
      name: "Austin Gill",
      role: "Chief Executive Officer, Olaroma",
      rating: 5,
      review:
        "Crescentic Digital has been exceptional. Their team is proactive, professional, and communicates clearly. A great partner to work with!",
      logo: "/imgs/NewBrand-logos/olaroma-logo-sm.webp",
      logoAlt: "Olaroma logo",
      website: "www.olaroma.com",
    },
    {
      name: "Kendal Savage",
      role: "Marketing Coordinator, Digital Beverage Group",
      rating: 5,
      review:
        "Very prompt, follows up, and detailed! Great working together on our website design project.",
      logo: "/imgs/NewBrand-logos/digital-bev-logo-sm.webp",
      logoAlt: "Digital Beverage Group logo",
      website: "",
    },
  ];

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

  useEffect(() => {
    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style jsx>{`
        // .keen-slider__slide {
        //   height: 100% !important;
        // }
      `}</style>
      <section className={`${bgColor} ${textColor} py-16`}>
        <div className="max-w-7xl mx-auto px-4 md:px-4 pt-10 pb-16 max-md:pb-0">
          {/* Main Slider with 2 Carts */}
          <div
            ref={mainSliderRef}
            className="keen-slider md:h-[480px] rounded-lg overflow-hidden"
          >
            {/* Cart 1 — Pierre Fabre Case Study */}
            <div className="keen-slider__slide md:h-full p-0 md:p-4">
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
                    10+ Years of Trusted Digital Partnership with Pierre Fabre
                    USA
                  </h2>

                  {/* Description */}
                  <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
                    Pierre Fabre USA is the American subsidiary of the global
                    French healthcare and dermo-cosmetics group founded by
                    Pierre Fabre. In the United States, the company focuses
                    primarily on dermatology-driven skincare and specialty
                    pharmaceuticals, bringing science-backed French formulations
                    to the U.S. market.
                  </p>

                  {/* Brand Logos */}
                  <div className="flex flex-wrap items-center gap-2 md:gap-4">
                    <Image
                      src="/imgs/testimonial/avene.png"
                      alt="Avène"
                      width={70}
                      height={30}
                      loading="lazy"
                      className="object-contain w-[60px] md:w-[90px]"
                    />
                    <Image
                      src="/imgs/testimonial/ducray.png"
                      alt="Ducray"
                      width={70}
                      height={30}
                      loading="lazy"
                      className="object-contain w-[60px] md:w-[90px]"
                    />
                    <Image
                      src="/imgs/testimonial/Klorane.png"
                      alt="Klorane"
                      width={70}
                      height={30}
                      loading="lazy"
                      className="object-contain w-[60px] md:w-[90px]"
                    />
                    <Image
                      src="/imgs/testimonial/Furterer.png"
                      alt="Furterer"
                      width={70}
                      height={30}
                      loading="lazy"
                      className="object-contain w-[60px] md:w-[90px]"
                    />
                  </div>
                </div>

                {/* Right — Testimonial Card */}
                <div className="" data-aos="fade-left">
                  <div className=" border border-gray-200 rounded-2xl px-2 py-6 md:p-8 shadow-sm">
                    {/* Stars */}
                    <div className="flex justify-center max-md:gap-0.5 max-md:mb-2 gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-6 h-6 max-md:w-3.5 max-md:h-3.5 text-orange-500 fill-orange-500"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-center text-gray-700 max-md:text-sm text-base leading-relaxed max-md:mb-3 mb-6">
                      Thanks to Crescentic Digital&apos;s efforts, the client
                      has grown and maintained a high-converting eight-figure
                      DTC and B2B e-commerce business with no meaningful
                      downtime over ten years. Crescentic Digital communicates
                      clearly and is proactive. The team&apos;s technical
                      expertise is commendable.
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
                      <p className="max-md:text-xs font-bold text-gray-900">
                        Jeffrey Petrosillo
                      </p>
                      <p className="max-md:text-xs text-sm text-gray-500">
                        CCO E-Commerce, Pierre Fabre
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cart 2 — Existing Testimonial Content with Nested Slider */}
            <div className="keen-slider__slide md:h-full p-0 md:p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start md:h-full min-w-0 md:overflow-y-auto overflow-visible">
                {/* Left Text */}
                <div
                  data-aos="fade-right"
                  className="md:h-full md:overflow-y-auto overflow-visible"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Image
                      src="/imgs/testimonial/dot-bullet.png"
                      alt="Orange dot bullet"
                      width={10}
                      height={10}
                      loading="lazy"
                    />
                    <h3 className="text-2xl font-semibold">
                      What Our Clients Say
                    </h3>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
                    Client Success Is Our Greatest Reward
                  </h2>
                  <p className="text-lg leading-relaxed">
                    At Crescentic Digital, our work is defined by the impact we
                    make. From startups to enterprises, we&apos;ve helped
                    businesses streamline, scale, and succeed through tailored
                    digital solutions. Our client partnerships are built on
                    trust, transparency, and measurable results.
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
                <div
                  data-aos="fade-left"
                  className="flex flex-col min-w-0 pb-0"
                >
                  {/* h-[280px] md:h-[390px] */}
                  <div className="relative">
                    <div
                      ref={sliderRef}
                      className="keen-slider rounded-lg overflow-hidden mx-auto"
                    >
                      {testimonialsData.map((testimonial) => (
                        <div
                          key={`${testimonial.name}-${testimonial.logo}`}
                          className="keen-slider__slide h-auto flex justify-center items-stretch"
                        >
                          <div className="md:px-3 pt-2 pb-1 w-full h-full max-h-full">
                            {/* <Image
                                src={`/imgs/testimonial/person-${i}.png`}
                                alt={`Person ${i}`}
                                width={100}
                                loading="lazy"
                                height={500}
                                className="max-h-full w-[100%]"
                              /> */}
                            <Testimonialcard
                              name={testimonial.name}
                              rating={testimonial.rating}
                              review={testimonial.review}
                              logo={testimonial.logo}
                              logoAlt={testimonial.logoAlt}
                              website={testimonial.website}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Slider Arrows */}
          <div className="flex justify-center gap-4 mt-2 md:mt-8">
            <button
              type="button"
              aria-label="Previous testimonial"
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
              type="button"
              aria-label="Next testimonial"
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
