"use client";

import Image from "next/image";
import React, { useState } from "react";

const FaqSection = ({
  heading = "Frequently Asked Questions",
  faqs = [],
  color = "bg-orange-600",
  icon,
}) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const defaultFaqs = [
    {
      question: "What is custom web development?",
      answer:
        "Custom web development means building websites tailored to your business needs, unlike pre-built templates. This allows more flexibility, performance, and control.",
    },
    {
      question: "How much does custom web development cost in the USA?",
      answer:
        "It depends on project size and features. Prices typically range from $2,000 to $20,000+ based on complexity.",
    },
    {
      question: "What tech stack is best for scalable custom apps?",
      answer:
        "Stacks like MERN (MongoDB, Express, React, Node.js), Next.js, or Laravel are popular for modern scalable web apps.",
    },
    {
      question: "Custom vs Template-based web development?",
      answer:
        "Custom development offers flexibility and performance tailored to your brand, while templates are quicker but limited.",
    },
  ];

  const items = faqs.length ? faqs : defaultFaqs;

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white text-black px-6 lg:px-8 xl:px-16 py-[40px] md:py-[50px]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-[30px] md:text-[40px] mb-10 font-bold">{heading}</h2>

        <div className="space-y-2">
          {items.map((faq, index) => (
            <div key={index} className="bg-gray-200 rounded">
              <button
                onClick={() => toggleAccordion(index)}
                className="flex w-full justify-between items-center px-4 py-3 mb-0 text-left"
              >
                <span className="text-base md:text-2xl w-[85%] md:w-[90%] lg:w-[95%] font-medium text-black">
                  {faq.question}
                </span>
                <span
                  className={`w-10 h-10 flex items-center justify-center ${color} rounded transition-transform duration-300`}
                >
                  {icon === "plus" ? (
                    <Image
                      src="/imgs/services/plus-icon.svg"
                      alt="Expand answer"
                      width={18}
                      height={18}
                    />
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      className={`w-5 h-5 text-white transform transition-transform duration-300 ${
                        activeIndex === index ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M10 2a.75.75 0 01.75.75v12.59l1.95-2.1a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 111.1-1.02l1.95 2.1V2.75A.75.75 0 0110 2z"
                      />
                    </svg>
                  )}
                </span>
              </button>
              {activeIndex === index && (
                <div className="px-4 pb-5 text-black text-base md:text-lg bg-white pt-2">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
