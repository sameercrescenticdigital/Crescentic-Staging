"use client";
import React, { useEffect, useRef, useState } from "react";

const Counter = ({ target, duration = 2000, suffix = "", aos = "", aosDelay = 0 }) => {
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
      className="text-[60px] font-extrabold text-white text-shadow-count"
      data-aos={aos}
      data-aos-delay={aosDelay}
    >
      {count}
      {suffix}
    </h2>
  );
};

export default function ZoostBar() {
  return (
    <section
      className="bg-cover bg-no-repeat bg-center py-10"
      style={{ backgroundImage: "url('/imgs/services/zoost/zoost-bar-bg.png')" }}
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 text-center text-white">
          {/* Counter 1 */}
          <div
            className="border-b-4 md:border-b-0 md:border-r-4 items-center justify-center border-white py-2"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <Counter target={4} suffix="x" aos="zoom-in" aosDelay={100} />
            <p className="text-xl font-medium mt-1">Higher conversion</p>
          </div>

          {/* Counter 2 */}
          <div
            className="border-b-4 md:border-b-0 lg:border-r-4 items-center justify-center border-white py-2"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Counter target={25} suffix="%" aos="zoom-in" aosDelay={200} />
            <p className="text-xl font-medium mt-1">Carts recovered</p>
          </div>

          {/* Counter 3 */}
          <div
            className="border-b-4 md:border-b-0 md:border-r-4 items-center justify-center border-white py-2"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Counter target={1} suffix="k" aos="zoom-in" aosDelay={300} />
            <p className="text-xl font-medium mt-1">Download</p>
          </div>

          {/* Counter 4 */}
          <div
            className="md:border-b-0 items-center justify-center border-white py-2"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <Counter target={24} suffix="/7" aos="zoom-in" aosDelay={400} />
            <p className="text-xl font-medium mt-1">Support teams</p>
          </div>
        </div>
      </div>
    </section>
  );
}
