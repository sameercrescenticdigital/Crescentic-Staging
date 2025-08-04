"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

// Full case study list
const allCaseStudies = [
  {
    title: "E-skills Academy",
    img: "/imgs/case-study/E-skills.png",
    link: "/case-studies/eskills-academy",
  },
  {
    title: "Personafyed",
    img: "/imgs/case-study/personafyed.png",
    link: "/case-studies/personafyed",
  },
  {
    title: "Oliono",
    img: "/imgs/case-study/cs4-img2.png",
    link: "/case-studies/oliono",
  },
  {
    title: "PitStopArabia’s",
    img: "/imgs/case-study/cs5-img1.png",
    link: "/case-studies/pitstop-arabia",
  },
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
    title: "Salam Takaful",
    img: "/imgs/case-study/takaful.png",
    link: "/case-studies/salam-takaful",
  },
  {
    title: "Healthy Choices",
    img: "/imgs/case-study/cs8-img3.png",
    link: "/case-studies/healthy-choices",
  },
];

// Shuffle utility
function getRandomTwo(arr) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 2);
}

const CasestudyBanner = () => {
  const pathname = usePathname();

  const [selectedStudies, setSelectedStudies] = useState([]);

  // Run random selection only on client
  useEffect(() => {
    const randomTwo = getRandomTwo(allCaseStudies);
    setSelectedStudies(randomTwo);
  }, []);

  return (
    <section
      className="bg-black py-20"
      style={{
        backgroundImage: "url('/imgs/spotted-slider/spotted-bg.png')",
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h1
            className="text-white text-4xl md:text-6xl font-bold"
            data-aos="fade-up"
          >
            Our Digital Transformation <br /> Success Stories
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {selectedStudies.map((item, idx) => (
            <div key={idx} className="even:lg:mt-5" data-aos="flip-up">
              <Image
                src={item.img}
                alt={item.title}
                width={500}
                height={300}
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
