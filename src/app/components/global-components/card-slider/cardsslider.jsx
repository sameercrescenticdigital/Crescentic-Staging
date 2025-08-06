"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const SixCardSlider = ({ cards = [] }) => {
  const timerRef = useRef(null);

  const [sliderRef] = useKeenSlider({
    loop: false, // No infinite loop
    slides: { perView: 1, spacing: 24 },
    created(slider) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        //  Only slide forward if not on last slide
        if (slider.track.details.rel < slider.track.details.slides.length - 1) {
          slider.next();
        } else {
          clearInterval(timerRef.current); // Stop autoplay
        }
      }, 8000);
    },
  });

  useEffect(() => {
    return () => clearInterval(timerRef.current); // Clean up on unmount
  }, []);

  // Group cards in sets of 4 (no overlap)
  const grouped = [];
  for (let i = 0; i < cards.length; i += 4) {
    grouped.push(cards.slice(i, i + 4));
  }

  return (
    <div className="relative">
      <div ref={sliderRef} className="keen-slider">
        {grouped.map((group, slideIndex) => (
          <div key={slideIndex} className="keen-slider__slide">
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 md:grid-rows-2">
              {group.map((card, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-md border border-black shadow h-full cursor-pointer"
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
