"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const allCaseStudies = [
  {
    title: "Infinity Computers",
    img: "/imgs/case-study/infinity-thumbnail.webp",
    link: "/case-studies/infinity-computers",
    alt: "Infinity Computers",
    date: "2026-11-23",
  },
  {
    title: "1010 Sleep",
    img: "/imgs/case-study/1010Sleep-thumbnail.webp",
    link: "/case-studies/1010sleep",
    alt: "1010 Sleep",
    date: "2026-10-19",
  },
  {
    title: "Awkward Conversations",
    img: "/imgs/case-study/Awkard_listing.webp",
    link: "/case-studies/awkward-conversations",
    alt: "Awkward Conversations",
    date: "2026-09-25",
  },
  {
    title: "RF Salon’s",
    img: "/imgs/case-study/r-f-title.png",
    link: "/case-studies/rfsalon",
    alt: "RF Salon",
    date: "2026-01-01",
  },
  {
    title: "AveneDerm’s",
    img: "/imgs/case-study/cs7-img1.png",
    link: "/case-studies/avenederm",
    alt: "AveneDerms",
    date: "2026-01-01",
  },
  {
    title: "Healthy Choices",
    img: "/imgs/case-study/cs8-img3.png",
    link: "/case-studies/healthy-choices",
    alt: "Healthy Choices",
    date: "2026-01-01",
  },
  {
    title: "Issa Online",
    img: "/imgs/case-study/Issa-Online-img.png",
    link: "/case-studies/issa-online",
    alt: "Issa Online",
    date: "2026-01-01",
  },
  {
    title: "Tailwind",
    img: "/imgs/case-study/Tailwind-img.png",
    link: "/case-studies/tailwind",
    alt: "Tailwind",
    date: "2026-01-01",
  },
  {
    title: "Xebec",
    img: "/imgs/case-study/cs11-img4.png",
    link: "/case-studies/xebec",
    alt: "Xebec",
    date: "2026-01-01",
  },
  {
    title: "Xebec Extend",
    img: "/imgs/case-study/xebec-extend-img.png",
    link: "/case-studies/xebec-extend",
    alt: "Xebec Extend",
    date: "2026-01-01",
  },
  {
    title: "ThreadMug",
    img: "/imgs/case-study/thread_mug_cs_slidder.webp",
    link: "/case-studies/threadmug",
    alt: "ThreadMug",
    date: "2026-09-22",
  },
  {
    title: "Heddels Shop",
    img: "/imgs/case-study/heddle_cs_thumbnail.webp",
    link: "/case-studies/heddels-shop",
    alt: "Heddels Shop",
    date: "2026-09-22",
  },
  {
    title: "Olaroma",
    img: "/imgs/case-study/Olaroma_thumbnail.webp",
    link: "/case-studies/olaroma",
    alt: "Olaroma",
    date: "2026-09-22",
  },
];

const sortedCaseStudies = [...allCaseStudies].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
);

const CasestudyBanner = () => {
  return (
    <>
      <section
        className="bg-[#000] py-32 bg-center"
        style={{
          backgroundImage: "url('/imgs/spotted-slider/spotted-bg.avif')",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Heading */}
          <div className="mb-12 text-center">
            <h1
              className="text-white text-4xl md:text-6xl font-bold"
              data-aos="fade-up"
            >
              Case Study
            </h1>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sortedCaseStudies.map((item, idx) => (
              <div key={idx} className="lg:mt-5" data-aos="flip-up">
                <Image
                  width={1000}
                  height={1000}
                  src={item.img}
                  alt={item.alt}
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
                    className="text-white bg-orange-500 hover:bg-transparent hover:bg-white hover:text-orange-500 px-5 py-2 rounded-full transition whitespace-nowrap"
                  >
                    View Case Study
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CasestudyBanner;
