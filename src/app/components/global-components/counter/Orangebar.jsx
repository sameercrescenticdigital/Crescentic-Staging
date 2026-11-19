"use client";
import React, { useEffect, useRef, useState } from "react";

const Counter = ({ target, duration = 2000, suffix = "" }) => {
  // Start at the real value so the server-rendered HTML (what Googlebot
  // indexes) contains the actual stats, not 0.
  const [count, setCount] = useState(target);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") return;

    let frameId;
    let armed = false; // true once we've reset to 0 while off-screen
    let firstCallback = true;

    const animate = () => {
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        setCount(Math.ceil(progress * target));
        if (progress < 1) frameId = requestAnimationFrame(tick);
      };
      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (firstCallback) {
          firstCallback = false;
          // Already visible on load: keep the real number, no flash to 0.
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }
          // Off-screen: hide the number until the user scrolls to it.
          setCount(0);
          armed = true;
          return;
        }

        if (armed && entry.isIntersecting) {
          observer.disconnect();
          animate();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, duration]);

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
