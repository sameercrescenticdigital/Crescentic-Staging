"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const CasestudyBanner = () => {
  const pathname = usePathname();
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
            {[
              // {
              //   title: "E-skills Academy",
              //   img: "/imgs/case-study/E-skills.png",
              //   link: "/case-studies/eskills-academy",
              // },
              // {
              //   title: "Personafyed",
              //   img: "/imgs/case-study/personafyed.png",
              //   link: "/case-studies/personafyed",
              // },
              // {
              //   title: "Oliono",
              //   img: "/imgs/case-study/cs4-img2.png",
              //   link: "/case-studies/oliono",
              // },
              // {
              //   title: "PitStopArabia’s",
              //   img: "/imgs/case-study/cs5-img1.png",
              //   link: "/case-studies/pitstop-arabia",
              // },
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
              // {
              //   title: "Salam Takaful",
              //   img: "/imgs/case-study/takaful.png",
              //   link: "/case-studies/salam-takaful",
              // },
              {
                title: "Healthy Choices",
                img: "/imgs/case-study/cs8-img3.png",
                link: "/case-studies/healthy-choices",
              },
            ].map((item, idx) => (
              <div key={idx} className="lg:mt-5" data-aos="flip-up">
                <Image
                  width={1000}
                  height={1000}
                  src={item.img}
                  alt={item.title}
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
