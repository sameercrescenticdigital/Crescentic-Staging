"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const CASE_STUDIES_TO_SHOW = 3;

const allCaseStudies = [
  {
    title: "RF Salon’s",
    img: "/imgs/case-study/r-f-title.png",
    link: "/case-studies/rfsalon",
  },
  {
    title: "AveneDerm’s",
    img: "/imgs/case-study/cs7-img1.png",
    link: "/case-studies/avenederm",
  },
  {
    title: "Healthy Choices",
    img: "/imgs/case-study/cs8-img3.png",
    link: "/case-studies/healthy-choices",
  },
  {
    title: "Issa Online",
    img: "/imgs/case-study/Issa-Online-img.png",
    link: "/case-studies/issa-online",
  },
  {
    title: "Tailwind",
    img: "/imgs/case-study/Tailwind-img.png",
    link: "/case-studies/tailwind",
  },
  {
    title: "Xebec",
    img: "/imgs/case-study/cs11-img4.png",
    link: "/case-studies/xebec",
  },
  {
    title: "Xebec Extend",
    img: "/imgs/case-study/xebec-extend-img.png",
    link: "/case-studies/xebec-extend",
  },
];

const getSeed = (value) => {
  return value.split("").reduce((seed, char) => seed + char.charCodeAt(0), 0);
};

const getStableShuffledStudies = (seedValue) => {
  const seed = getSeed(seedValue || "/");

  return [...allCaseStudies]
    .map((study, index) => ({
      ...study,
      order: (seed + index * 37) % allCaseStudies.length,
    }))
    .sort((a, b) => a.order - b.order)
    .slice(0, CASE_STUDIES_TO_SHOW);
};

const CasestudyBanner = () => {
  const pathname = usePathname();

  const displayedCaseStudies = useMemo(
    () => getStableShuffledStudies(pathname),
    [pathname]
  );

  return (
    <section
      className="bg-black py-20"
      style={{
        backgroundImage: "url('/imgs/spotted-slider/spotted-bg.avif')",
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2
            className="text-white text-4xl md:text-6xl font-bold"
            data-aos="fade-up"
          >
            Our Digital Transformation <br /> Success Stories
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayedCaseStudies.map((item) => (
            <div key={item.link} className="lg:mt-5" data-aos="flip-up">
              <Image
                src={item.img}
                alt={item.title}
                width={500}
                height={300}
                loading="lazy"
                className="w-full h-auto rounded-lg mb-4 object-cover"
              />
              <div className="flex items-center justify-between">
                <h4 className="text-white text-2xl font-semibold">
                  {item.title}
                </h4>
                <Link
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white bg-orange-600 hover:bg-transparent hover:bg-white hover:text-orange-600 px-5 py-2 rounded-full transition whitespace-nowrap"
                >
                  View Case Study
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CasestudyBanner;
