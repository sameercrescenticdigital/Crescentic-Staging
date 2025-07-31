"use client";

import React from "react";
import Link from "next/link";

const ServicesSection3 = () => {
  return (
    <section
    id="digital-marketing"
      className="bg-gray-900 text-white py-20"
      style={{ backgroundImage: "url('/imgs/3d-bg-2.png')" }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-end gap-12">
          {/* Left Column */}
          <div
            className="lg:w-1/3 text-center lg:text-left"
            data-aos="fade-right"
          >
            <h2 className="text-4xl font-bold mb-3">Digital Marketing</h2>
            <p className="text-lg mb-6">
              At Crescentic Digital, we go beyond running campaigns — we craft
              powerful digital marketing strategies that fuel growth and build
              lasting connections. As one of the leading digital marketing
              agencies, we’ve delivered impactful results, helping businesses
              across industries expand their reach, engage their audience, and
              succeed locally and globally.
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:w-2/3">
            <div
              className="flex flex-wrap justify-center gap-6 px-2"
              data-aos="fade-left"
            >
              {[
                {
                  title: "Search Engine Optimization",
                  slug: "search-engine-optimization",
                },
                {
                  title: "Search Engine Marketing",
                  slug: "search-engine-marketing",
                },
                {
                  title: "Social Media Management",
                  slug: "social-media-management",
                },
                {
                  title: "Conversion Rate Optimization",
                  slug: "conversion-rate-optimization",
                },
                {
                  title: "Email Marketing",
                  slug: "email-marketing-services",
                },
              ].map((service, idx) => (
                <Link
                  key={idx}
                  href={`/services/${service.slug}`}
                  className="no-underlinew-full sm:w-1/2 lg:w-1/4"
                >
                  <div className="rounded-lg border hover:bg-white/20 transition p-6 text-center cursor-pointer h-full flex py-12 items-center justify-center sm:w-full">
                    <h4 className="text-lg font-medium">{service.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection3;
