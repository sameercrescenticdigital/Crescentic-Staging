"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const BarSection = () => {
  return (
    <section
    id="ai-solutions"
      className="bg-gray-900 text-white py-20"
      style={{ backgroundImage: "url('/imgs/3d-bg-2.png')" }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 md:items-center items-start">
          {/* Left Column */}
          <div className="text-center lg:text-left" data-aos="fade-up-right">
            <h2 className="text-4xl font-bold mt-5">AI Solution</h2>
            <p className="text-lg">
              At Crescentic Digital, we harness the power of AI to deliver smart
              solutions that transform businesses. From Generative AI and
              Natural Language Processing to advanced Speech Recognition, our
              innovative technologies help organizations automate, engage, and
              scale like never before — locally and globally.
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2">
            <div className="flex justify-center" data-aos="fade-up">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Generative AI",
                    slug: "generative-ai",
                    image: "/imgs/services/bar-1.png",
                  },
                  {
                    title: "Natural Language Processing",
                    slug: "natural-language-processing",
                    image: "/imgs/services/bar-2.png",
                  },
                  {
                    title: "Speech Recognition",
                    slug: "speech-recognition",
                    image: "/imgs/services/bar-3.png",
                  },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={`/services/${item.slug}`}
                    className="group text-white transition text-center"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={280}
                      height={450}
                      className="rounded-2xl object-cover w-full h-auto mx-auto transition-transform duration-300 group-hover:scale-105"
                    />
                    <h4 className="mt-4 text-lg font-semibold group-hover:text-orange-600 transition-colors duration-300">
                      {item.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BarSection;
