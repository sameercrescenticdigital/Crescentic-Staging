"use client";
import React, { useEffect, useRef, useState } from "react";

const Counter = ({ target, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          animateCount();
          setHasAnimated(true);
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const animateCount = () => {
    let start = 0;
    const increment = target / (duration / 16);

    const update = () => {
      start += increment;
      if (start < target) {
        setCount(Math.ceil(start));
        requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };

    update();
  };

  return (
    <h2 ref={ref} className="text-white font-bold text-6xl mt-4">
      {count}
      {suffix}
    </h2>
  );
};

export default function OrangeBar2({ counters, heading = "Results" }) {
  const defaultCounters = [
    { label: "App Store Rating", target: 4.7, suffix: "+" },
    { label: "Certifications", target: 65, suffix: "%" },
    { label: "Apps Download", target: 50, suffix: "K" },
    { label: "Processing Time Reduced", target: 30, suffix: "%" },
    { label: "Decrease  in-branch Support", target: 40, suffix: "%" },
  ];

  const displayCounters = counters || defaultCounters;

  return (
    <section className="bg-orange-500 py-16">
      <div className="container mx-auto px-4">
        {/* Title */}
        {heading && (
          <div className="w-full mb-10">
            <h2 className="text-3xl font-thin text-center text-white">
              {heading}
            </h2>
          </div>
        )}

        {/* Flex Row for Counters */}
        <div className="flex flex-col sm:flex-row flex-nowrap sm:overflow-x-auto lg:overflow-visible gap-6 justify-center">
          {displayCounters.map((item, idx) => (
            <div
              key={idx}
              className="min-w-[270px] sm:max-w-[290px] flex-shrink-0 flex justify-center"
            >
              <div className="text-center border p-8 rounded-xl w-full h-full">
                <p className="text-2xl font-normal text-white mb-2">
                  {item.label}
                </p>
                <Counter target={item.target} suffix={item.suffix} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
