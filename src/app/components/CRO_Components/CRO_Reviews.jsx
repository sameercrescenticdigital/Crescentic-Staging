import Image from "next/image";
import React from "react";

const ORANGE = "#ff6900";

const reviews = [
  {
    text: "Great experience working on this CRO project. Clear communication, smooth collaboration, and a successful outcome. Highly recommended!",
    name: "David Shuck",
    brand: "Shop Heddels",
  },
  {
    text: "“They are professional and fast. Done great job in improving my CRO for the Landing page”",
    name: "Mateusz",
    brand: "1010 Sleep",
  },
  {
    text: "They are responsive, talented, dependable, and genuinely committed to delivering high-quality work. He took great care of my project, and I would gladly work with him again.",
    name: "John",
    brand: "ThreadMug",
  },
];

const QuoteIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6 text-gray-900"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M10 7c-3.3 0-6 2.7-6 6v4h6v-6H7c0-1.7 1.3-3 3-3V7zm10 0c-3.3 0-6 2.7-6 6v4h6v-6h-3c0-1.7 1.3-3 3-3V7z" />
  </svg>
);

const Stars = () => (
  <div className="flex justify-center gap-1" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 20 20"
        className="h-5 w-5"
        fill={ORANGE}
        aria-hidden="true"
      >
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
      </svg>
    ))}
  </div>
);

const CRO_Reviews = () => {
  return (
    <section className="py-12 md:pb-16 pt-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            What clients say.
          </h2>
          <p className="mt-2 text-[16px] text-black md:text-[18px]">
            Feedback from the brands we've worked with.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-[14px] md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className="flex flex-col items-center rounded-lg border bg-white p-4 text-center transition-all duration-300 hover:-translate-y-1 shadow-[inset_0px_0px_5px_2px_rgba(0,0,0,0.025)]"
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <Image src="/imgs/services/quotes.svg" alt="Quote" width={30} height={30} />
              <blockquote className="mt-2 flex-1 text-[16px] flex justify-center items-center  text-black">
                {r.text}
              </blockquote>
              <figcaption className="mt-3 text-[16px] font-bold text-black">
                {r.name} - {r.brand}
              </figcaption>
              <div className="mt-2">
                <Stars />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CRO_Reviews;
