"use client";

import React, { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import Testimonialcard from "../testimonial-card/Testimonialcard";

// "What Our Clients Say": centred heading, then a slider of the existing
// Testimonialcard (1 card on mobile, 2 from tablet up), dots below.
// Loops and moves on its own every few seconds; pauses while hovered.
//
// Optional (off by default, so existing pages look the same):
//   paddingTop    – space above the section, e.g. "48px" or "3rem"
//   paddingBottom – space below the section, e.g. "48px"
//   Each one, when set, is used on every screen size instead of the
//   default responsive spacing on that side.
const defaultTestimonials = [
  {
    name: "All In One Digital Ltd.",
    rating: 5,
    review:
      "Crescentic Digital is a fantastic team member and works hard at providing the best quality at a fair price. I look forward to working with Salik more in the future! Thank you for the claims form",
    logo: "/imgs/NewBrand-logos/aio.avif",
    logoAlt: "All In One Digital logo",
  },
  {
    name: "ISSA Online",
    rating: 5,
    review:
      "Crescentic Digital delivered an exceptional high-fidelity Shopify redesign with a strong CRO focus. The first draft was ready within 24 hours, and the attention to detail exceeded expectations. Highly recommended!",
    logo: "/imgs/NewBrand-logos/issa-short2.avif",
    logoAlt: "ISSA Online logo",
  },
  {
    name: "XEBEC",
    rating: 5,
    review:
      "Crescentic Digital was a joy to work with. From the ease and speed of communication, to his ability to exceed our expectations on the project deliverable, we recommend him for any Shopify dev project (specifically, ours was tied to developing a private app).",
    logo: "/imgs/NewBrand-logos/xebex.avif",
    logoAlt: "XEBEC logo",
  },
  {
    name: "RUPT",
    rating: 5,
    review:
      "Crescentic Digital has been nothing short of incredible throughout a project that took longer than expected (through no fault of his). Incredibly knowledgeable, patient, and always replied quickly. Very satisfied with his work.",
    logo: "/imgs/NewBrand-logos/Rupt.avif",
    logoAlt: "RUPT logo",
    website: "www.rupt.com",
  },
  {
    name: "International Event Products (iep)",
    rating: 5,
    review:
      "Crescentic Digital did a great job fixing an issue in Shopify for us. His work was perfect and he didn't stop until we were satisfied!",
    logo: "/imgs/NewBrand-logos/IEP.avif",
    logoAlt: "International Event Products logo",
  },
  {
    name: "Pet Wish Pros",
    rating: 5,
    review:
      "Crescentic Digital did a great job of accomplishing what we needed to fix issues with a website data migration.",
    logo: "/imgs/NewBrand-logos/petwp.avif",
    logoAlt: "Pet Wish Pros logo",
  },
];

const TestimonialCardsSlider = ({
  heading = "What Our Clients Say",
  testimonials = defaultTestimonials,
  bgColor = "bg-white",
  autoplay = 3000, // ms between slides; 0 turns it off
  paddingTop = "",
  paddingBottom = "",
}) => {
  const sectionStyle = {};
  if (paddingTop) sectionStyle.paddingTop = paddingTop;
  if (paddingBottom) sectionStyle.paddingBottom = paddingBottom;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: { perView: 1, spacing: 16 },
    breakpoints: {
      "(min-width: 768px)": { slides: { perView: 2, spacing: 32 } },
    },
    created() {
      setLoaded(true);
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  useEffect(() => {
    if (!autoplay || paused) return;
    const id = setInterval(() => instanceRef.current?.next(), autoplay);
    return () => clearInterval(id);
  }, [autoplay, paused, instanceRef]);

  return (
    <section
      className={`${bgColor} py-12 md:pb-16 pt-0`}
      style={paddingTop || paddingBottom ? sectionStyle : undefined}
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className="text-3xl md:text-[40px] font-bold text-black text-center mb-8 md:mb-10"
          data-aos="fade-up"
        >
          {heading}
        </h2>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div ref={sliderRef} className="keen-slider">
            {testimonials.map((t) => (
              <div
                key={`${t.name}-${t.logo}`}
                className="keen-slider__slide flex justify-center py-1"
              >
                <Testimonialcard
                  name={t.name}
                  rating={t.rating}
                  review={t.review}
                  logo={t.logo}
                  logoAlt={t.logoAlt}
                  website={t.website}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dots: one per testimonial */}
        {loaded && testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((t, idx) => (
              <button
                key={`dot-${t.name}-${idx}`}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                aria-current={currentSlide === idx}
                onClick={() => instanceRef.current?.moveToIdx(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? "w-6 bg-[#ff6900]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialCardsSlider;
