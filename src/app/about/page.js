import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/about" },
  title: " Get to Know Crescentic Digital: Where Ideas Drive Innovation",
  description:
    "Discover Crescentic Digital with 12+ years of innovation and strategy. We craft smart digital solutions and B2B/B2C stores that drive growth and real results.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/about",
  },
  keywords: [
    "about Crescentic Digital",
    "company overview",
    "tech partner",
    "digital agency",
    "innovation-focused",
  ],
};

import React from "react";
import Slider from "../components/global-components/white-slider/slider1";
import AboutCards from "./about-cards/aboutcards";
import OrangeBar from "../components/global-components/counter/Orangebar";
import SpottedSlider from "@/app/components/global-components/spotted-slider/spottedslider";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "../components/global-components/contact-section/contact";

export default function About() {
  return (
    <>
      <section className="relative w-full overflow-hidden py-44">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/videos/about-bg-thumbnail.jpg" // <- Show instantly
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/about-bg-optimized-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* Content */}
        <div
          className="relative z-20 flex flex-col justify-center items-start text-white max-w-7xl mx-auto px-4"
          data-aos="fade-up"
        >
          <h1 className="text-4xl md:text-6xl max-w-2xl font-bold mb-4">
            Get to Know Crescentic Digital: Where Ideas Drive Innovation
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mb-6">
            Welcome to Crescentic Digital. We simplify complexity through
            innovative digital solutions. We build custom B2B and B2C online
            stores using Shopify and Magento, backed by 12+ years of experience
            and real results that speak for themselves.
          </p>
        </div>
      </section>

      <section>
        <Slider />
      </section>
      <section>
        <AboutCards />
      </section>
      <section>
        <OrangeBar />
      </section>
      <section>
        <SpottedSlider />
      </section>
      <section>
        <TestimonialCarousel />
      </section>
      <section>
        <BlogCards />
      </section>
      <section>
        <Contactsec />
      </section>
    </>
  );
}
