"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const ServiceSection4 = () => {
  return (
    <section
    id="graphic-designing"
      className="bg-white py-20"
      style={{ backgroundImage: "url('/imgs/3d-bg.png')" }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left Column */}
          <div className="text-center lg:text-left" data-aos="fade-right">
            <h2 className="text-4xl font-bold mb-4">Graphic Designing</h2>
            <p className="text-lg text-gray-700">
              At Crescentic Digital, we don’t just design visuals — we create
              stunning, functional designs that elevate brands and deliver
              exceptional user experiences. From UI/UX, web and app design to
              logos and complete brand identities, our creative solutions help
              businesses stand out and connect meaningfully with audiences
              worldwide.
            </p>
          </div>

          {/* Middle Column - Image */}
          <div className="flex justify-center" data-aos="fade-up">
            <Image
              src="/imgs/services/section4-1.png"
              width={520}
              height={400}
              className="rounded-2xl object-cover"
              alt="Hero Image"
            />
          </div>

          {/* Right Column - List */}
          <div
            className="text-center lg:text-left mt-6 lg:mt-0"
            data-aos="fade-left"
          >
            <ul className="space-y-4">
              <li>
                <Link
                  href="/services/ui-ux-design"
                  className="text-lg text-gray-800 hover:text-orange-600 font-medium transition"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/logo-brand-identity"
                  className="text-lg text-gray-800 hover:text-orange-600 font-medium transition"
                >
                  Logo & Brand Identity
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-app-design"
                  className="text-lg text-gray-800 hover:text-orange-600 font-medium transition"
                >
                  Web & App Design
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection4;
