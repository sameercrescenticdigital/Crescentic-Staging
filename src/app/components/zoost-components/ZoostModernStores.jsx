"use client";
import { useState } from "react";
import Image from "next/image";

const tabs = [
  {
    label: (
      <>
        Shopify <span className="font-normal mx-3">&rarr;</span> <span className="font-normal">Instant integration.</span>
      </>
    ),
    img: "/imgs/services/zoost/store-preview-shopify.png",
  },
  {
    label: (
      <>
        Adobe Commerce (Magento) <span className="font-normal mx-3">&rarr;</span> <span className="font-normal">Enterprise-ready extensions.</span>
      </>
    ),
    img: "/imgs/services/zoost/store-preview-magento.png",
  },
  {
    label: (
      <>
        BigCommerce / WooCommerce <span className="font-normal mx-3">&rarr;</span> <span className="font-normal">Flexible APIs</span>
      </>
    ),
    img: "/imgs/services/zoost/store-preview-big-woo-commerce.png",
  },
  {
    label: (
      <>
        Custom platforms <span className="font-normal mx-3">&rarr;</span> <span className="font-normal">We plug right in.</span>
      </>
    ),
    img: "/imgs/services/zoost/store-preview-custom-platform.png",
  },
];

export default function ZoostModernStores() {
  const [active, setActive] = useState(0);

  return (
    <section className="w-full py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <h2
          className="text-3xl font-extrabold text-center mb-7 text-black"
          data-aos="fade-down"
          data-aos-duration="800"
        >
          Built for Modern Stores
        </h2>
        {/* Integration tags */}
        <div
          className="flex flex-wrap justify-center gap-5 mb-8"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="800"
        >
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              type="button"
              className={`mx-2 px-8 py-2 rounded-full font-semibold text-base text-center shadow focus:outline-none bg-gray-100 text-gray-900 hover:text-white hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500
                ${active === idx
                  ? " bg-gradient-to-r from-cyan-400 to-purple-500 text-white"
                  : ""}
              `}
              onClick={() => setActive(idx)}
              data-aos="fade-up"
              data-aos-delay={250 + idx * 100}
              data-aos-duration="700"
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* Store preview image */}
        <div
          className="w-full flex justify-center"
          data-aos="zoom-in"
          data-aos-delay="400"
          data-aos-duration="900"
          key={active} // ensures animation on tab change
        >
          <Image
            src={tabs[active].img}
            alt="Modern Store Preview"
            width={2000}
            height={2000}
            className="w-full h-auto object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}