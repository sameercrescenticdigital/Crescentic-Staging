"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useEffect, useRef } from "react";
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
    date: "2026-09-25",
  },
  {
    title: "AveneDerm’s",
    img: "/imgs/case-study/cs7-img1.png",
    link: "/case-studies/avenederm",
    date: "2026-01-01",
  },
  {
    title: "RF Salon’s",
    img: "/imgs/case-study/r-f-title.png",
    link: "/case-studies/rfsalon",
    date: "2026-01-01",
  },
  {
    title: "Healthy Choices",
    img: "/imgs/case-study/cs8-img3.png",
    link: "/case-studies/healthy-choices",
    date: "2026-01-01",
  },
  {
    title: "Issa Online",
    img: "/imgs/case-study/Issa-Online-img.png",
    link: "/case-studies/issa-online",
    date: "2026-01-01",
  },
  {
    title: "Tailwind",
    img: "/imgs/case-study/Tailwind-img.png",
    link: "/case-studies/tailwind",
    date: "2026-01-01",
  },
  {
    title: "Xebec",
    img: "/imgs/case-study/cs11-img4.png",
    link: "/case-studies/xebec",
    date: "2026-01-01",
  },
  {
    title: "Xebec Extend",
    img: "/imgs/case-study/xebec-extend-img.png",
    link: "/case-studies/xebec-extend",
    date: "2026-01-01",
  },
  {
    title: "ThreadMug",
    img: "/imgs/case-study/thread_mug_cs_slidder.webp",
    link: "/case-studies/threadmug",
    date: "2026-09-22",
  },
  {
    title: "Heddels Shop",
    img: "/imgs/case-study/heddle_cs_thumbnail.webp",
    link: "/case-studies/heddels-shop",
    date: "2026-09-22",
  },
  {
    title: "Olaroma",
    img: "/imgs/case-study/Olaroma_thumbnail.webp",
    link: "/case-studies/olaroma",
    date: "2026-09-22",
  },
];

const sortedCaseStudies = [...allCaseStudies].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
);

const CasestudyBanner = () => {
  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    mode: "snap",
    slides: {
      perView: 3,
      spacing: 20,
    },
    breakpoints: {
      "(max-width: 1023px)": {
        slides: {
          perView: 2,
          spacing: 15,
        },
      },
      "(max-width: 639px)": {
        slides: {
          perView: 1,
          spacing: 10,
        },
      },
    },
  });

  const timerRef = useRef(null);

  useEffect(() => {
    if (instanceRef.current) {
      timerRef.current = setInterval(() => {
        instanceRef.current?.next();
      }, 5000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [instanceRef]);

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

      <div className="max-w-7xl mx-auto px-4">
        <div ref={sliderRef} className="keen-slider">
          {sortedCaseStudies.map((item, i) => (
            <div key={`${item.link}-${i}`} className="keen-slider__slide px-4">
              <Image
                src={item.img}
                alt={item.title}
                width={500}
                height={300}
                loading="lazy"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="w-full h-auto rounded-lg mb-4 object-cover"
              />
              <div className="flex items-center justify-between">
                <h3 className="text-white text-2xl font-semibold">
                  {item.title}
                </h3>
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
