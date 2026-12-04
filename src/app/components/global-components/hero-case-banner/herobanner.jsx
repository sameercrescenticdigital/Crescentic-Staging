"use client";

import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";

const HeroCaseBanner = ({
  title = "Eskills Academy",
  subtitle = "Case Study",
  industry = "Industry: E-Learning / Online Education",
  platform,
  Multilingual,
  projectType,
  description = "Custom Web Development for Eskills Academy to Enhance Online Learning Experience.",
  imageSrc = "/imgs/case-study/case-study.png",
  ctaText = "Contact Us",
  ctaLink = "/contact#contact-section",
}) => {
  // Preload the banner background (moved here from the root layout)
  preload("/imgs/stage-bg.png", { as: "image" });

  return (
    <section
      className="bg-gray-900 text-white py-24"
      style={{
        backgroundImage: "url('/imgs/stage-bg.png')",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse sm:flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Text Section */}
          <div className="lg:w-2/5 w-full" data-aos="fade-right">
            <h6 className="uppercase text-white tracking-wide mb-2 text-lg">
              {subtitle}
            </h6>
            <h1 className="text-5xl font-bold mb-3">{title}</h1>
            <p className="mt-2 text-lg font-semibold">{industry}</p>
            {platform ? (
              <p className="mt-2 text-lg font-semibold">{platform}</p>
            ) : null}
            {projectType ? (
              <p className="mt-2 text-lg font-semibold">{projectType}</p>
            ) : null}

            {Multilingual ? (
              <p className="mt-2 text-lg font-semibold">{Multilingual}</p>
            ) : null}

            <p className="mt-2 text-lg mb-4">{description}</p>

            <Link
              href={ctaLink}
              className="inline-block bg-transparent border px-9 rounded-full text-white font-semibold py-3 shadow hover:bg-orange-500 hover:text-white transition duration-300"
            >
              {ctaText}
            </Link>
          </div>

          {/* Right Image Section */}
          <div
            className="lg:w-3/5 w-full text-center lg:text-end"
            data-aos="fade-left"
          >
            <Image
              src={imageSrc}
              width={800}
              height={500}
              className="rounded object-cover inline-block"
              alt={`${title} Hero Image`}
              // Hero image at the top of the page: load it right away
              // instead of lazily (it is usually the largest thing on screen).
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCaseBanner;
