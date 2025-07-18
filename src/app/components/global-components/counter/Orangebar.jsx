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
      { threshold: 0.5 }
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
    <h2
      ref={ref}
      className="text-5xl font-extrabold text-white text-shadow-count "
    >
      {count}
      {suffix}
    </h2>
  );
};

export default function OrangeBar() {
  return (
    <section className="bg-orange-600 pt-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 text-center text-white">
          {/* Counter 1 */}
          <div className="border-b-4 md:border-b-0 md:border-r-4 items-center justify-center border-white sm:mb-12">
            <Counter target={10} suffix="+" />
            <p className="text-lg font-medium mt-2">Years of Experience</p>
          </div>

          {/* Counter 2 */}
          <div className="border-b-4 md:border-b-0 md:border-r-4 items-center justify-center border-white sm:mb-12">
            <Counter target={20} />
            <p className="text-lg font-medium mt-2">Certifications</p>
          </div>

          {/* Counter 3 */}
          <div className="border-b-4 md:border-b-0 md:border-r-4 items-center justify-center border-white sm:mb-12">
            <Counter target={5} suffix="M" />
            <p className="text-lg font-medium mt-2">User Community</p>
          </div>

          {/* Counter 4 */}
          <div className=" md:border-b-0 md:border-r-4 items-center justify-center border-white sm:mb-12">
            <Counter target={2} suffix="K" />
            <p className="text-lg font-medium mt-2">Active Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
