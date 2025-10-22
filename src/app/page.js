"use client";

import { useEffect, useState } from "react";
import AOSInitializer from "./components/global-components/AOSInitializer";
import AOS from "aos";
import "aos/dist/aos.css";
import "./styles/globals.css";
import Slider1 from "./components/global-components/white-slider/slider1";
import SpottedSlider from "./components/global-components/spotted-slider/spottedslider";
import OrangeBar from "./components/global-components/counter/Orangebar";
import TestimonialCarousel from "./components/global-components/testimonial-slider/Testimonialcarousel";
import CaseStudyBanner from "./components/case-study-sec/casestudy";
import BlogCards from "./components/global-components/recent-blogs/blogcards";
import GalaxySection from "./components/global-components/galaxy-section/galaxysection";
import Blogslider from "./components/global-components/blog-slider/blogslider";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import TypewriterEffect from "@/app/components/global-components/typewriter-text/TypewriterText";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [dir, setDir] = useState("ltr");

  useEffect(() => {
    setDir(document.documentElement.dir || "ltr");
    const observer = new MutationObserver(() => {
      setDir(document.documentElement.dir || "ltr");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen flex flex-col">
      {/* === Hero Section with Background Video === */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* Background Video with Poster */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/imgs/stage-bg.png" // <- Show instantly
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/optimized-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* LCP Elements: No AOS delay */}
        <div className="relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl max-w-3xl font-bold mb-4 text-white">
            {/* Hidden full text for instant LCP */}
            <span className="sr-only">
              Innovation & Growth with Digital Transformation Consulting
            </span>
            <TypewriterEffect
              text="Innovation & Growth with Digital Transformation Consulting"
              speed={60}
              pause={8000}
            />
          </h1>

          <p className="text-lg md:text-xl max-w-xl mb-6">
            Get real results with digital transformation consulting that
            simplifies change and helps your business thrive in today’s digital
            world.
          </p>

          <Link
            href="/services"
            className="bg-orange-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-transparent hover:border hover:text-orange-600 transition"
          >
            Explore Services
          </Link>
        </div>
      </section>

      {/* === White Badge Slider Section === */}
      <section className="relative z-30">
        <Slider1 />
      </section>
      <section>
        <Blogslider />
      </section>
      <section>
        <CaseStudyBanner />
      </section>
      <section>
        <TestimonialCarousel />
      </section>
      <section>
        <SpottedSlider />
      </section>

      <section
        className="relative w-full py-14 bg-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: "url('/imgs/3d-bg.png')" }}
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-12 items-center gap-6">
          {/* Left Image */}
          <div className="flex col-span-12 sm:col-span-6 md:col-span-3 justify-center md:justify-start">
            <Image
              src="/imgs/section-left.png"
              alt="Left Side"
              width={500}
              height={500}
              data-aos="fade-right"
              loading="lazy"
              className="md:w-40 w-sm lg:w-60 xl:w-72"
            />
          </div>

          {/* Center Content */}
          <div
            className="col-span-12 md:col-span-6 text-center z-10"
            data-aos="zoom-in"
          >
            <h4 className="text-2xl font-medium text-gray-500 mb-2 mt-2">
              About Our Company
            </h4>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Simplify Success Through Digital Innovation
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-black mb-6">
              Innovation starts with better solutions. Through digital
              innovation, we combine advanced technology with business insight
              to solve challenges, spark growth and move your business forward
              with goal-driven strategies.
            </p>
            <Link
              href="/contact#contact-section"
              className="inline-block bg-orange-600 border border-orange-600 text-white px-6 py-3 rounded-full font-medium hover:bg-black hover:text-white hover:border-black transition"
            >
              Get Started Now
            </Link>
          </div>

          {/* Right Image */}
          <div className="flex col-span-12 sm:col-span-6 md:col-span-3 justify-center md:justify-end">
            <Image
              data-aos="fade-left"
              src="/imgs/section-right.png"
              width={500}
              height={500}
              alt="Right Side"
              loading="lazy"
              className="md:w-40 w-sm lg:w-60 xl:w-72"
            />
          </div>
        </div>
      </section>

      <GalaxySection />
      <section>
        <OrangeBar />
      </section>
      <section>
        <BlogCards />
      </section>
      <section>
        <Contactsec />
      </section>
    </main>
  );
}
