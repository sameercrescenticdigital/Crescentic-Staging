"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const SixCardSlider = ({ cards = [], customStyle }) => {
  const timerRef = useRef(null);
  const [slidesPerGroup, setSlidesPerGroup] = useState(4);

  // ✅ Responsive grouping logic
  useEffect(() => {
    const updateGroupCount = () => {
      if (window.innerWidth < 640)
        setSlidesPerGroup(1); // mobile
      else if (window.innerWidth < 1024)
        setSlidesPerGroup(2); // tablet
      else setSlidesPerGroup(4); // desktop
    };
    updateGroupCount();
    window.addEventListener("resize", updateGroupCount);
    return () => window.removeEventListener("resize", updateGroupCount);
  }, []);

  const [sliderRef] = useKeenSlider({
    loop: false,
    slides: { perView: 1, spacing: 24 },
    created(slider) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        if (slider.track.details.rel < slider.track.details.slides.length - 1) {
          slider.next();
        } else {
          clearInterval(timerRef.current);
        }
      }, 8000);
    },
  });

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  // ✅ Group cards dynamically based on screen
  const grouped = [];
  for (let i = 0; i < cards.length; i += slidesPerGroup) {
    grouped.push(cards.slice(i, i + slidesPerGroup));
  }

  return (
    <div className="relative">
      <div ref={sliderRef} className="keen-slider">
        {grouped.map((group, slideIndex) => (
          <div key={slideIndex} className="keen-slider__slide">
            <div
              className={`grid gap-6
                ${
                  slidesPerGroup === 4
                    ? "grid-cols-2 md:grid-cols-2 md:grid-rows-2"
                    : slidesPerGroup === 2
                      ? "grid-cols-2"
                      : "grid-cols-1"
                }`}
            >
              {group.map((card, index) => (
                <div
                  key={index}
                  className={`bg-white p-6 rounded-md border border-black shadow h-full ${customStyle}`}
                >
                  {card.image && (
                    <div className="mb-4">
                      <Image
                        src={card.image}
                        alt={card.title || "Card icon"}
                        width={60}
                        height={60}
                      />
                    </div>
                  )}
                  <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
                  <p className="text-black text-lg">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SixCardSlider;
