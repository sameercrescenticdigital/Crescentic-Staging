"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function BlogSlider() {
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

  const cards = [
    {
      title: "Digital Solutions",
      img: "/imgs/digital-solution.avif",
      link: "/services#digital-solutions",
      desc: `Build smarter experiences with the right tech. We offer complete digital solutions including web development and app development to help your business create better experiences, work smarter, move faster and stay ready for whatever comes next.`,
    },
    {
      title: "Digital Marketing",
      img: "/imgs/digital-marketing.avif",
      link: "/services#digital-marketing",
      desc: `Reach more people. Get measurable results. Our digital marketing services cover SEO, SEM, social media, CRO, and email marketing to boost your visibility, attract the right audience, and grow your brand effectively.`,
    },
    {
      title: "Graphic Designing",
      img: "/imgs/graphic-designing.avif",
      link: "/services#graphic-designing",
      desc: `Designs that speak, sell and stand out. Our graphic designing services turn ideas into visuals that connect instantly. From UI/UX to Figma prototypes, every design enhances experience and builds your brand presence.`,
    },
    {
      title: "AI Solutions",
      img: "/imgs/ai-solution.avif",
      link: "/services#ai-solutions",
      desc: `AI-powered tools, seamless workflows and real-time insights. Our AI solutions use Generative AI, NLP and Robotic Process Automation to simplify work, boost efficiency and spark innovation across your business.`,
    },
    {
      title: "Custom Web Development",
      img: "/imgs/customwebd.avif",
      link: "/services/custom-website-development",
      desc: `Our Custom Web Development Solutions for Enterprises are designed to provide secure, scalable, and responsive websites that cater to large-scale operations, ensuring your business achieves high performance and seamless user engagement.`,
    },
  ];

  return (
    <section
      className="body-font bg-white bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: "url('/imgs/curve-bg.png')" }}
    >
      <div className="max-w-7xl mx-auto px-4 pt-24 pb-24 max-md:pb-0">
        <h2
          className="text-3xl max-w-4xl mx-auto text-center mb-10 md:text-5xl font-bold text-gray-900"
          data-aos="zoom-in-down"
        >
          We Offer Top Digital Transformation <br/> Services in the US
        </h2>

        <div ref={sliderRef} className="keen-slider">
          {cards.map((card, index) => (
            <div key={index} className="keen-slider__slide rounded-lg p-4">
              <div className="rounded-lg overflow-hidden">
                <Image
                  width={500}
                  height={500}
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover object-center h-full w-full"
                />
              </div>

              <div className="flex items-center justify-between px-4 gap-3 mt-5">
                <h2 className="text-2xl font-medium text-black">
                  {card.title}
                </h2>
                <Link
                  href={card.link}
                  aria-label={`Learn more about ${card.title}`}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-black text-black hover:bg-orange-600 hover:border-white hover:text-white transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>

              <p className="leading-relaxed px-4 text-black mt-2 text-lg">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
