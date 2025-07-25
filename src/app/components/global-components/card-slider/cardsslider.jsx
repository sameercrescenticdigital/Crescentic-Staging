"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const SixCardSlider = ({ cards = [] }) => {
  const timerRef = useRef(null);

  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 1,
    },
    created(slider) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        slider.next();
      }, 8000); // Auto-slide every 8 seconds
    },
  });

  useEffect(() => {
    return () => clearInterval(timerRef.current); // Clean up
  }, []);

  // Create overlapping slides: [0–3], [2–5]
  const grouped = [];
  for (let i = 0; i <= cards.length - 4; i += 2) {
    grouped.push(cards.slice(i, i + 4));
  }

  return (
    <div className="relative">
      <div ref={sliderRef} className="keen-slider">
        {grouped.map((group, slideIndex) => (
          <div key={slideIndex} className="keen-slider__slide">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {group.map((card, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-md border border-black shadow h-full"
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
