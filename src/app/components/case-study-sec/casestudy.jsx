"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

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

const CasestudyBanner = () => {
  return (
    <section
      className="bg-black py-20 overflow-hidden"
      style={{
        backgroundImage: "url('/imgs/spotted-slider/spotted-bg.avif')",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 mb-14">
        <div className="text-center">
          <h2
            className="text-white text-4xl md:text-6xl font-bold"
            data-aos="fade-up"
          >
            Our Digital Transformation <br /> Success Stories
          </h2>
        </div>
      </div>

      <div className="overflow-hidden w-full">
        <div className="marquee-track flex">
          {[...allCaseStudies, ...allCaseStudies].map((item, i) => (
            <div
              key={`${item.link}-${i}`}
              className="flex-shrink-0 px-4"
              style={{ width: "calc(100vw / 3)" }}
            >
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

      <style jsx>{`
        .marquee-track {
          animation: scrollRTL 40s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes scrollRTL {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default CasestudyBanner;
