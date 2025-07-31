"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { KeenSliderPlugin, useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const ServicesSection2 = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [loaded, setLoaded] = React.useState(false);
  const [sliderRef, instanceRef] = useKeenSlider(
    {
      loop: true,
      slides: {
        perView: 1,
      },
      duration: 1000,
      dragSpeed: 1,
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel);
      },
      created() {
        setLoaded(true);
      },
    },
    []
  );

  // Autoplay manually on creation
  React.useEffect(() => {
    if (!instanceRef.current) return;
    const interval = setInterval(() => {
      instanceRef.current?.next();
    }, 10000);
    return () => clearInterval(interval);
  }, [instanceRef]);

  const services = [
    {
      title: "Web Development",
      description:
        "At Crescentic Digital, we go beyond building websites — we design powerful digital platforms that drive growth and create memorable user journeys. As one of leading web development agencies, we’ve delivered successful projects, helping businesses from various industries thrive locally and on the global stage.",
      image: "/imgs/services/section2-1.webp",
      items: [
        "Custom Website Development",
        "Ecommerce Web Development",
        "Shopify Development",
        "Magento Development",
        "WordPress Development",
        "Web Portal Development",
        "React Web Development",
      ],
    },
    {
      title: "App Development",
      description:
        "At Crescentic Digital, we go beyond building websites — we design powerful digital platforms that drive growth and create memorable user journeys. As one of leading web development agencies, we’ve delivered successful projects, helping businesses from various industries thrive locally and on the global stage.",
      image: "/imgs/services/section2-2.webp",
      items: [
        "Android App Development",
        "iOS App Development",
        "Flutter App Development",
      ],
    },
  ];

  return (
    <section
      className="py-20 bg-gray-200"
      id="digital-solutions"
      data-aos="fade-up"
      style={{
        backgroundImage: "url('/imgs/3d-bg.png')",
      }}
    >
      <div className="keen-slider" ref={sliderRef}>
        {services.map((service, index) => (
          <div key={index} className="keen-slider__slide">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center py-12">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                  <p className=" text-gray-700  text-lg">
                    {service.description}
                  </p>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-semibold mb-4">
                    Digital Solution
                  </h2>
                  <Image
                    src={service.image}
                    width={420}
                    height={500}
                    className="object-cover rounded-2xl"
                    alt="Service Image"
                  />
                </div>
                <div className="text-center lg:text-left">
                  <ul className="mt-6 space-y-2 text-lg">
                    {service.items.map((item, idx) => {
                      const slug = item.toLowerCase().replace(/\s+/g, "-");
                      return (
                        <li key={idx}>
                          <Link
                            href={`/services/${slug}`}
                            className=" text-1xl text-gray-800 hover:text-orange-600 font-medium transition"
                          >
                            {item}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loaded && (
        <div className="flex justify-center mt-6">
          {services.map((_, idx) => (
            <button
              key={idx}
              onClick={() => instanceRef.current?.moveToIdx(idx)}
              className={`w-3 h-3 rounded-full mx-1 ${
                currentSlide === idx ? "bg-orange-600" : "bg-gray-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ServicesSection2;
