"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import "./styles/globals.css";
import Image from "next/image";
import Link from "next/link";
import TypewriterEffect from "@/app/components/global-components/typewriter-text/TypewriterText";
import CaseStudyBanner from "./components/case-study-sec/casestudy";

/*
  Dynamic imports — these reduce initial JS/requests by loading heavy components
  only when the client needs them. Keep the same visual layout and styles.
*/
const Slider1 = dynamic(
  () => import("./components/global-components/white-slider/slider1"),
  { ssr: false, loading: () => <div className="h-12" /> },
);
const Slider2 = dynamic(
  () => import("./components/global-components/white-slider/slider2"),
  { ssr: false, loading: () => <div className="h-12" /> },
);
const SpottedSlider = dynamic(
  () => import("./components/global-components/spotted-slider/spottedslider"),
  { ssr: false, loading: () => <div className="h-12" /> },
);
const OrangeBar = dynamic(
  () => import("./components/global-components/counter/Orangebar"),
  { ssr: false, loading: () => <div className="h-24" /> },
);
const TestimonialCarousel = dynamic(
  () =>
    import("./components/global-components/testimonial-slider/Testimonialcarousel"),
  { ssr: false, loading: () => <div className="h-40" /> },
);
const BlogCards = dynamic(
  () => import("./components/global-components/recent-blogs/blogcards"),
  { ssr: false, loading: () => <div className="h-28" /> },
);
const GalaxySection = dynamic(
  () => import("./components/global-components/galaxy-section/galaxysection"),
  { ssr: false, loading: () => <div className="h-28" /> },
);
const Blogslider = dynamic(
  () => import("./components/global-components/blog-slider/blogslider"),
  { ssr: false, loading: () => <div className="h-28" /> },
);
const Contactsec = dynamic(
  () => import("@/app/components/global-components/contact-section/contact"),
  { ssr: false, loading: () => <div className="h-40" /> },
);

export default function Home() {
  const [dir, setDir] = useState("ltr");

  // Hero video loads after the page has fully loaded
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

  // Start the hero video only AFTER the page has fully loaded
  // (so the video does not slow down the first view of the page)
  useEffect(() => {
    let idleId;
    let timeoutId;

    const startVideo = () => {
      if ("requestIdleCallback" in window) {
        // Wait until the browser is free (max 2 seconds)
        idleId = window.requestIdleCallback(() => setLoadVideo(true), {
          timeout: 2000,
        });
      } else {
        // Safari fallback
        timeoutId = setTimeout(() => setLoadVideo(true), 200);
      }
    };

    if (document.readyState === "complete") {
      startVideo(); // page already loaded
    } else {
      window.addEventListener("load", startVideo); // wait for page load
    }

    return () => {
      window.removeEventListener("load", startVideo);
      if (idleId && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <main className="min-h-screen flex flex-col">
      {/* === Hero Section with lazy background video === */}
      <section
        ref={heroRef}
        className="relative w-full h-screen overflow-hidden"
      >
        {/*
          Render a poster first (instant LCP). Only create the <video> element
          (and download the mp4) after the page load event sets loadVideo=true.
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
            <source
              src="/videos/compressed/optimized-video.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* LCP Elements: No AOS delay */}
        <div className="relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl max-w-3xl font-bold mb-4 text-white">
            <span className="sr-only">
              Scaling E-commerce is hard We make the tech part easy
            </span>
            <TypewriterEffect
              text="Scaling E-commerce is hard We make the tech part easy"
              speed={60}
              pause={8000}
            />
          </h1>

          <p className="text-lg md:text-xl max-w-xl mb-6">
            Get real results with digital transformation consulting that
            simplifies change and helps your business thrive in today’s digital
            world.
          </p>

          <div className="flex gap-4">
            <Link
              href="https://calendly.com/crescenticdigital/30min"
              className="bg-orange-600 text-white px-6 py-3 rounded-full font-semibold border border-transparent hover:bg-transparent hover:border-white hover:text-orange-600 transition"
            >
              Schedule a call
            </Link>
            <Link
              href="/case-studies"
              className=" text-white px-6 py-3 rounded-full font-semibold bg-transparent border hover:text-orange-600 transition"
            >
              See our work
            </Link>
          </div>
        </div>
      </section>

      <section>
        <TestimonialCarousel />
      </section>

      <section>
        <CaseStudyBanner />
      </section>

      {/* === Defer heavy visual sections (dynamic components) === */}
      <section className="relative z-30">
        <Slider1 />
      </section>

      <section>
        <Blogslider />
      </section>

      <section className="relative z-20 pt-10 pb-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Client</h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-600">
          Trusted by $10M+ brands with high-performance ecommerce solutions.
        </p>
      </section>

      <section>
        <Slider2 />
      </section>

      <section>
        <SpottedSlider />
      </section>

      <section
        className="relative w-full py-14 bg-white bg-cover bg-center overflow-hidden"
        data-lazy-bg="/imgs/3d-bg.png"
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-12 items-center gap-6">
          {/* Left Image (non-LCP) */}
          <div className="flex col-span-12 sm:col-span-6 md:col-span-3 justify-center md:justify-start">
            <Image
              src="/imgs/section-left.avif"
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
              src="/imgs/section-right.avif"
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

      {/* === Explore More / Resources Section === */}
      <section
        className="relative w-0 h-0 bg-black bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden"
        data-aos="fade-up"
      >
        {/* Decorative background overlay */}
        <div className="absolute inset-0 bg-[url('/imgs/curve-bg.png')] bg-cover bg-center opacity-10"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore More Resources
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-14">
            Discover more ways Crescentic drives digital success — explore our
            core services, success stories, and trusted global insights.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* === Card 1 === */}
            <div
              className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-orange-500 transition-all hover:-translate-y-1"
              data-aos="zoom-in"
            >
              <h3 className="text-xl font-semibold mb-3 text-white">
                Our Core Services
              </h3>
              <p className="text-white/70 mb-6">
                Unlock tailored digital transformation, automation, and
                performance strategies built for business growth.
              </p>
              <div className="flex flex-col space-y-2 text-orange-400 font-medium">
                <Link href="/services" className="hover:underline">
                  All Services
                </Link>
                <Link
                  href="/services/ecommerce-web-development"
                  className="hover:underline"
                >
                  E‑commerce Services
                </Link>
                <Link href="/services/zoost-ai" className="hover:underline">
                  Zoost AI{" "}
                </Link>
                <Link href="/services/ui-ux-design" className="hover:underline">
                  UI / UX Design
                </Link>
                <Link
                  href="/services/search-engine-optimization"
                  className="hover:underline"
                >
                  Revenue with Proven SEO
                </Link>
                <Link
                  href="/contact#contact-section"
                  className="hover:underline"
                >
                  Request a Proposal
                </Link>
              </div>
            </div>

            {/* === Card 2 === */}
            <div
              className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-orange-500 transition-all hover:-translate-y-1"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <h3 className="text-xl font-semibold mb-3 text-white">
                Learn & Grow
              </h3>
              <p className="text-white/70 mb-6">
                Read our latest insights, explore innovation ideas, and see how
                we help businesses grow through digital evolution.
              </p>
              <div className="flex flex-col space-y-2 text-orange-400 font-medium">
                <Link href="/blog" className="hover:underline">
                  Latest Blog Articles
                </Link>
                <Link
                  href="/blog/5-local-seo-mistakes-that-are-hurting-your-business-growth"
                  className="hover:underline"
                >
                  5 Local SEO Mistakes
                </Link>
                <Link
                  href="/blog/why-white-label-services-might-be-the-best-investment-for-your-business"
                  className="hover:underline"
                >
                  White‑Label Services
                </Link>
                <Link
                  href="/blog/wireframing-and-prototyping-secrets-every-ux-designer-needs"
                  className="hover:underline"
                >
                  Wireframing and Prototyping Secrets Every UX Designer Needs
                </Link>
                <Link
                  href="/blog/how-ai-in-marketing-transforms-holiday-season-campaigns"
                  className="hover:underline"
                >
                  How AI in Marketing Transforms Holiday Season Campaigns
                </Link>
                <Link href="/case-studies" className="hover:underline">
                  Our Success Stories
                </Link>
              </div>
            </div>

            {/* === Card 3 === */}
            <div
              className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-orange-500 transition-all hover:-translate-y-1"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <h3 className="text-xl font-semibold mb-3 text-white">
                Trusted Industry Guides
              </h3>
              <p className="text-white/70 mb-6">
                Stay updated with reliable resources from top global platforms
                covering performance, innovation, and web standards.
              </p>
              <div className="flex flex-col space-y-2 text-orange-400 font-medium">
                <a
                  href="https://developers.google.com/web/fundamentals"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Google Web Fundamentals
                </a>
                <a
                  href="https://developer.mozilla.org/en-US/docs/Web/Performance"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  MDN Performance Docs
                </a>
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Next.js Official Docs
                </a>
                <Link href="/about" className="hover:underline">
                  About Crescentic
                </Link>
                <Link href="/privacy-policy" className="hover:underline">
                  Privacy & Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
