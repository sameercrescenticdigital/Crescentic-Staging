"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiShopify, SiWoocommerce } from "react-icons/si";
import { FaCheck } from "react-icons/fa";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  Data — edit text and numbers here                                   */
/* ------------------------------------------------------------------ */

const potentialStats = [
  { value: 20000, decimals: 0, label: "Visits Per Month" },
  { value: 3.0, decimals: 1, suffix: "%", label: "Current conversion" },
  { value: 3.3, decimals: 1, suffix: "%", label: "After a small lift" },
  {
    value: 22,
    decimals: 0,
    prefix: "+",
    suffix: "%",
    label: "Orders Per Month",
    highlight: true,
  },
];
// symbols shown between the boxes above
const potentialOperators = ["×", "→", "="];

const proofStats = [
  { from: 3, value: 5, suffix: "%", label: "Conversion rate" },
  { value: 37, prefix: "+", suffix: "%", label: "Mobile conversion" },
  { value: 22, prefix: "+", suffix: "%", label: "Mobile conversion" },
];

const callouts = [
  "Clearer product information",
  "Stronger trust and reassurance",
  "A smoother path to checkout",
];

const hesitationCards = [
  {
    title: "Product choice & clarity",
    text: "Shoppers are interested, but can still feel unsure before buying.",
  },
  {
    title: "Mobile buying experience",
    text: "A large share of traffic comes from mobile, where small issues can lead to drop-offs.",
  },
  {
    title: "Cart & checkout friction",
    text: "Extra steps, distractions or lack of confidence can stop shoppers from completing their order.",
  },
];

const processSteps = [
  {
    title: "Discover",
    text: "Understand how shoppers use your site and where they drop off.",
  },
  {
    title: "Prioritize",
    text: "Focus on the changes with the highest potential impact.",
  },
  {
    title: "Test & Measure",
    text: "Run controlled tests and learn what actually moves the needle.",
  },
];

const funnel = [
  { label: "Product view", value: 100 },
  { label: "Add to cart", value: 16 },
  { label: "Checkout", value: 9 },
  { label: "Purchase", value: 5 },
];

/* ------------------------------------------------------------------ */
/*  Count-up number                                                     */
/*  Starts at the real value so the server HTML (what Google reads)     */
/*  has the actual numbers; counts up when scrolled into view.          */
/* ------------------------------------------------------------------ */

const CountUp = ({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1600,
}) => {
  const [current, setCurrent] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") return;

    let frameId;
    let first = true;
    let armed = false;

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setCurrent(value * eased);
        if (p < 1) frameId = requestAnimationFrame(tick);
      };
      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }
          setCurrent(0);
          armed = true;
          return;
        }
        if (armed && entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value, duration]);

  const formatted = Number(current).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/*  Small pieces                                                        */
/* ------------------------------------------------------------------ */

const PlatformLogos = () => (
  <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
    <div
      className="flex items-center gap-2"
      data-aos="fade-up"
      data-aos-delay="0"
    >
      <Image
        src="/imgs/services/shopify_logo.webp"
        alt="Shopify"
        width={150}
        height={150}
      />
    </div>
    <div className="" data-aos="fade-up" data-aos-delay="100">
      <Image
        src="/imgs/services/adobe_logo.webp"
        alt="Shopify"
        width={150}
        height={150}
      />
    </div>
    <div className="" data-aos="fade-up" data-aos-delay="100">
      <Image
        src="/imgs/services/magento_logo.webp"
        alt="Shopify"
        width={150}
        height={150}
      />
    </div>
    <div data-aos="fade-up" data-aos-delay="300">
      <Image
        src="/imgs/services/woocommerce_logo.webp"
        alt="WooCommerce"
        width={150}
        height={150}
      />
    </div>
  </div>
);

const ProductMockup = () => (
  <div className="w-full lg:flex lg:items-center lg:gap-10">
    <Image
      src="/imgs/services/flow_img.webp"
      alt="Product Mockup"
      width={1000}
      height={300}
    />
  </div>
);

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

const CRO_Stats = ({ caseStudyLink = "/case-studies" }) => {
  return (
    <section className="bg-white text-black py-16 md:pb-20 pt-[35px] overflow-hidden">
      {/* Custom AOS animation for the funnel bars (grow from the left) */}
      <style>{`
        [data-aos="cro-bar"] { transform: scaleX(0); transform-origin: left; transition-property: transform; }
        [data-aos="cro-bar"].aos-animate { transform: scaleX(1); }
      `}</style>

      <div className="max-w-7xl mx-auto px-4">
        {/* ---------- Platforms ---------- */}
        <div className="flex items-center gap-4 mb-8" data-aos="fade-up">
          <span className="h-px flex-1 bg-gray-400" />
          <p className="text-center text-[16px] md:text-[20px] font-medium">
            Experienced across Shopify, Adobe Commerce and ecommerce brands
          </p>
          <span className="h-px flex-1 bg-gray-400" />
        </div>
        <PlatformLogos />

        {/* ---------- Your next sale ---------- */}
        <div
          className="mt-12 rounded-lg bg-[#fdeee2] p-6 sm:p-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"
          data-aos="fade-up"
        >
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Your next sale may <br className="hidden sm:block" />
              already be on your website.
            </h2>
            <p className="mt-3 text-[16px] max-w-md">
              A small lift in conversion can turn your existing traffic into a
              meaningful increase in orders and revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-2">
            {potentialStats.map((stat, i) => (
              <React.Fragment key={stat.label}>
                <div
                  className={`rounded-md px-4 py-3 text-center min-w-[110px] ${
                    stat.highlight
                      ? "bg-orange-600 text-white"
                      : "bg-white border border-gray-200"
                  }`}
                  data-aos="zoom-in"
                  data-aos-delay={i * 120}
                >
                  <p className="text-2xl font-bold">
                    <CountUp {...stat} />
                  </p>
                  <p className="text-[15px] mt-0.5">{stat.label}</p>
                </div>
                {i < potentialOperators.length && (
                  <span
                    className="hidden sm:block text-black text-[20px]"
                    aria-hidden="true"
                  >
                    {potentialOperators[i]}

                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ---------- Proof over promises ---------- */}
        <div
          className="mt-3 rounded-lg border border-gray-300 p-6 sm:p-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center"
          data-aos="fade-up"
        >
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold">
              Proof over promises.
            </h2>
            <p className="mt-2 text-[16px]">
              Real results from our CRO work with ecommerce brands.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {proofStats.map((stat, i) => (
              <div
                key={i}
                className="rounded-lg border border-black px-6  py-3 text-center min-w-[160px] hover:border-orange-500 hover:shadow-md transition duration-300"
                data-aos="fade-up"
                data-aos-delay={i * 150}
              >
                <p className="text-2xl font-bold">
                  {stat.from !== undefined && (
                    <>
                      {stat.from}%{" "}
                      <span className="text-orange-600">→</span>{" "}
                    </>
                  )}
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="text-[15px] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Better buying experience ---------- */}
        <div
          className="mt-3 rounded-lg bg-[#fdeee2] p-6 sm:p-8 grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-center"
          data-aos="fade-up"
        >
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              A better buying experience, higher conversion.
            </h2>
            <p className="mt-3 text-[16px] max-w-md">
              For a previous project, we improved conversion from 3% to 5% by
              making the buying process easier.
            </p>
            <Link
              href={caseStudyLink}
              className="mt-6 inline-block border border-black rounded-[4px] px-9 py-2.5 text-[16px] hover:bg-orange-500 hover:border-orange-500 hover:text-white transition duration-300"
            >
              View Case Study
            </Link>
          </div>
          <div data-aos="fade-left">
            <ProductMockup />
          </div>
        </div>

        {/* ---------- Where shoppers hesitate ---------- */}
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center py-6 border-b border-gray-400">
          <h2
            className="text-3xl md:text-4xl font-bold leading-tight"
            data-aos="fade-right"
          >
            Where shoppers hesitate, sales slow down.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {hesitationCards.map((card, i) => (
              <div
                key={card.title}
                className="rounded-lg border flex flex-col items-center justify-center bg-white p-5 text-center  hover:-translate-y-1 shadow-[inset_0px_0px_5px_2px_rgba(0,0,0,0.025)] transition duration-300"
                data-aos="fade-up"
                data-aos-delay={i * 150}
              >
                <h3 className="text-[16px] font-bold">{card.title}</h3>
                <p className="mt-1 text-[16px] text-black">{card.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- How we find what matters ---------- */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr_1.1fr] lg:items-center py-8 border-b border-gray-400">
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              How we find what matters.
            </h2>
            <p className="mt-3 text-[16px] max-w-xs">
              A focused, data-led process to uncover opportunities, test changes
              and improve conversion.
            </p>
          </div>

          <ol
            className="rounded-lg border  p-5 shadow-[inset_0px_0px_5px_2px_rgba(0,0,0,0.025)] space-y-3"
            data-aos="fade-up"
          >
            {processSteps.map((step, i) => (
              <li key={step.title} data-aos="fade-up" data-aos-delay={i * 150}>
                <p className="text-[16px] font-bold">
                  {i + 1}. {step.title}
                </p>
                <p className="text-[16px] text-black">{step.text}</p>
              </li>
            ))}
          </ol>

          <div data-aos="fade-left">
            <p className="text-[16px] font-bold mb-3">Funnel overview</p>
            <div className="space-y-3">
              {funnel.map((row, i) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[90px_1fr] items-center gap-3"
                >
                  <span className="text-[16px]">{row.label}</span>
                  <div className="relative h-6 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-orange-600"
                      style={{ width: `${Math.max(row.value, 5)}%` }}
                      data-aos="cro-bar"
                      data-aos-duration="1200"
                      data-aos-delay={i * 200}
                    />
                    <span
                      className={`absolute inset-0 flex items-center justify-center text-xs ${
                        row.value > 50 ? "text-white" : "text-gray-800"
                      }`}
                    >
                      {row.value}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CRO_Stats;
