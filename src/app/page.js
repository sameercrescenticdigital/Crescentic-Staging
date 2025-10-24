"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import AOSInitializer from "./components/global-components/AOSInitializer";
import "aos/dist/aos.css";
import "./styles/globals.css";
import Image from "next/image";
import Link from "next/link";
import TypewriterEffect from "@/app/components/global-components/typewriter-text/TypewriterText";

/*
  Dynamic imports — these reduce initial JS/requests by loading heavy components
  only when the client needs them. Keep the same visual layout and styles.
*/
const Slider1 = dynamic(
  () => import("./components/global-components/white-slider/slider1"),
  { ssr: false, loading: () => <div className="h-12" /> }
);
const SpottedSlider = dynamic(
  () => import("./components/global-components/spotted-slider/spottedslider"),
  { ssr: false, loading: () => <div className="h-12" /> }
);
const OrangeBar = dynamic(
  () => import("./components/global-components/counter/Orangebar"),
  { ssr: false, loading: () => <div className="h-24" /> }
);
const TestimonialCarousel = dynamic(
  () => import("./components/global-components/testimonial-slider/Testimonialcarousel"),
  { ssr: false, loading: () => <div className="h-40" /> }
);
const CaseStudyBanner = dynamic(
  () => import("./components/case-study-sec/casestudy"),
  { ssr: false, loading: () => <div className="h-28" /> }
);
const BlogCards = dynamic(
  () => import("./components/global-components/recent-blogs/blogcards"),
  { ssr: false, loading: () => <div className="h-28" /> }
);
const GalaxySection = dynamic(
  () => import("./components/global-components/galaxy-section/galaxysection"),
  { ssr: false, loading: () => <div className="h-28" /> }
);
const Blogslider = dynamic(
  () => import("./components/global-components/blog-slider/blogslider"),
  { ssr: false, loading: () => <div className="h-28" /> }
);
const Contactsec = dynamic(
  () => import("@/app/components/global-components/contact-section/contact"),
  { ssr: false, loading: () => <div className="h-40" /> }
);

export default function Home() {
  const [dir, setDir] = useState("ltr");

  // Lazy-load hero video only when hero is near viewport
  const heroRef = useRef(null);
  const [loadVideo, setLoadVideo] = useState(false);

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

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setLoadVideo(true);
            obs.disconnect();
          }
        });
      },
      { rootMargin: "400px" } // preload video when user approaches hero
    );
    if (heroRef.current) obs.observe(heroRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <main className="min-h-screen flex flex-col">
      {/* === Hero Section with lazy background video === */}
      <section ref={heroRef} className="relative w-full h-screen overflow-hidden">
        {/*
          Render a poster first (instant LCP). Only create the <video> element
          (and download the mp4) after IntersectionObserver sets loadVideo=true.
        */}
        {!loadVideo ? (
          <div
            className="absolute top-0 left-0 w-full h-full object-cover z-0 bg-center bg-cover"
            style={{ backgroundImage: "url('/imgs/stage-bg.png')" }}
            aria-hidden
          />
        ) : (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/imgs/stage-bg.png"
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
          >
            <source src="/videos/optimized-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* LCP Elements: No AOS delay */}
        <div className="relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl max-w-3xl font-bold mb-4 text-white">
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

      {/* === Defer heavy visual sections (dynamic components) === */}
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
          {/* Left Image (non-LCP) */}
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

          {/* Right Image (non-LCP) */}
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

      {/* Proper separate section for Resources */}
      <section className=" h-0 w-0 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore More Resources
          </h2>
          <p className="text-gray-600 text-base md:text-lg mb-12 max-w-2xl mx-auto">
            Dive deeper into our services or explore trusted industry guides to stay ahead in your digital journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            {/* Left Column: Internal Resources */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Resources</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/services" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">Digital Transformation Services</span>
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">Success Stories</span>
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">About Crescentic</span>
                  </Link>
                </li>
                <li>
                  <Link href="/contact#contact-section" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">Book a Consultation</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Right Column: External Resources */}
            <div className="space-y-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Industry Insights</h3>
              <ul className="space-y-4">
                <li>
                  <a href="https://developers.google.com/web/fundamentals" target="_blank" rel="noopener noreferrer" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">Google Web Fundamentals</span>
                  </a>
                </li>
                <li>
                  <a href="https://developer.mozilla.org/en-US/docs/Web/Performance" target="_blank" rel="noopener noreferrer" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">MDN Performance Docs</span>
                  </a>
                </li>
                <li>
                  <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="group inline-block text-orange-600 hover:text-orange-700 transition">
                    <span className="group-hover:underline">Next.js Official Docs</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ensure AOS is initialized (keeps same behavior) */}
      <AOSInitializer />
    </main>
  );
}
