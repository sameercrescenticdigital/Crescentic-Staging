
"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const SixCardSlider = ({
  cards = [],
  customStyle,
  iconWidth = 60,
  iconHeight = 60,
  autoplay = false,
  infinite = false,
}) => {
  const timerRef = useRef(null);
  const [slidesPerGroup, setSlidesPerGroup] = useState(4);

  // Responsive grouping logic
  useEffect(() => {
    const updateGroupCount = () => {
      if (window.innerWidth < 640) {
        setSlidesPerGroup(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerGroup(2);
      } else {
        setSlidesPerGroup(4);
      }
    };

    updateGroupCount();

    window.addEventListener("resize", updateGroupCount);

    return () => {
      window.removeEventListener("resize", updateGroupCount);
    };
  }, []);

  // Group cards dynamically
  const grouped = [];

  for (let i = 0; i < cards.length; i += slidesPerGroup) {
    grouped.push(cards.slice(i, i + slidesPerGroup));
  }

  // Keen Slider
  const [sliderRef, instanceRef] = useKeenSlider({
    loop: infinite && grouped.length > 1,

    slides: {
      perView: 1,
      spacing: 24,
    },
  });

  // Update slider when responsive grouping changes
  useEffect(() => {
    instanceRef.current?.update();
  }, [slidesPerGroup, cards.length]);

  // Autoplay with infinite looping
  useEffect(() => {
    clearInterval(timerRef.current);

    if (!autoplay || !instanceRef.current || grouped.length <= 1) {
      return;
    }

    timerRef.current = setInterval(() => {
      instanceRef.current?.next();
    }, 8000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, [autoplay, infinite, slidesPerGroup, cards.length]);

  // Cleanup
  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="relative">
      <div ref={sliderRef} className="keen-slider">
        {grouped.map((group, slideIndex) => (
          <div
            key={slideIndex}
            className="keen-slider__slide"
          >
            <div
              className={`grid gap-6 ${slidesPerGroup === 4
                  ? "grid-cols-2 md:grid-cols-2 md:grid-rows-2"
                  : slidesPerGroup === 2
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
            >
              {group.map((card, index) => (
                <div
                  key={card.id || card.title || index}
                  className={`bg-white p-6 rounded-md border border-black shadow h-full ${customStyle || ""}`}
                >
                  {card.image && (
                    <div className="mb-4">
                      <Image
                        src={card.image}
                        alt={card.title || "Card icon"}
                        width={iconWidth}
                        height={iconHeight}
                      />
                    </div>
                  )}

                  <h2 className="text-xl font-semibold mb-2">
                    {card.title}
                  </h2>

                  <p className="text-black text-lg">
                    {card.description}
                  </p>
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
