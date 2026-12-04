"use client";

import Image from "next/image";
import Link from "next/link";

const AiBanner = ({
  title = "Eskills Academy",
  subtitle = "",
  industry = "Industry: E-Learning / Online Education",
  platform,
  Multilingual,
  projectType,
  description = "Custom Web Development for Eskills Academy to Enhance Online Learning Experience.",
  imageSrc = "/imgs/case-study/case-study.png",
  ctaText1 = "Contact Us",
  ctaLink1 = "/contact#contact-section",
  ctaText2 = "Contact Us",
  ctaLink2 = "/contact#contact-section",
  imgWidth = 90,
  imgHeight = 90,
}) => {
  return (
    <section
      className="bg-gray-900 text-white py-24"
      style={{
        backgroundImage: "url('/imgs/ai-video-production/ai-banner.webp')",
      }}
    >
      <div className="max-w-[1280px] pt-20 mx-auto px-4">
        <div className="flex flex-col-reverse sm:flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Text Section */}
          <div className="lg:w-2/4 w-full" data-aos="fade-right">
            <h6 className="uppercase text-white tracking-wide mb-2 text-lg">
              {subtitle}
            </h6>
            <h1 className="text-4xl lg:text-5xl font-bold mb-3">{title}</h1>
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

            <div className="flex flex-col sm:flex-row gap-4">
              {ctaText1 && (
                <Link
                  href={ctaLink1}
                  className="inline-block bg-white border px-9 rounded-[4px] text-black  py-3 shadow w-max hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300 text-[16px] "
                >
                  {ctaText1}
                </Link>
              )}

              {ctaText2 && (
                <Link
                  href={ctaLink2}
                  className="inline-block bg-transparent border px-9 rounded-[4px] text-white  py-3 shadow w-max hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300 text-[16px] "
                >
                  {ctaText2}
                </Link>
              )}
            </div>
          </div>

          {/* Right Image Section */}
          <div
            className="lg:w-2/4 w-full text-center lg:text-center"
            data-aos="fade-left"
          >
            <Image
              src={imageSrc}
              width={imgWidth}
              height={imgHeight}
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

export default AiBanner;
