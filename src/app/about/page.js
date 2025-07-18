export const metadata = {
  title: "About Crescentic Digital | Your Trusted Tech & Innovation Partner",
  description:
    "Learn about Crescentic Digital’s 12+ years of expertise in building digital products, driving results, and delivering client-focused innovation.",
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
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/about-bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* Content */}
        <div
          className="relative z-20 flex flex-col justify-center items-start text-white max-w-7xl mx-auto px-4"
          data-aos="fade-up"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-6">
            Crescentic Digital is comprised of expert professionals who are
            always ready to uplift your business with elegant digital solutions
            and proper design. At Crescentic Digital, we create carefully
            organized websites and apps with powerful marketing frameworks that
            has an appealing interface. Our experts strive to ensure that every
            client’s goals are met, transforming ideas into optimal outcomes. If
            you are just starting out or expanding, we will provide a seamless
            experience in each stage of the digital world making it impactful
            and efficient.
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
