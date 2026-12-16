import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/contact" },
  title: " Contact Crescentic Digital | Let’s Build Something Great",
  description:
    "Ready to grow your business? Contact Crescentic Digital for expert digital solutions, from web and mobile apps to AI integration and more.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/contact",
  },
  keywords: [
    "contact Crescentic Digital",
    "get in touch",
    "request a quote",
    "tech consulting",
    "start a project",
  ],
};
import React from "react";
import { preload } from "react-dom";
import ContactCards from "./contact-cards/contact";
import Form from "./contact-form/form";

export default function About() {
  // Start downloading the hero background right away (it is the largest
  // thing on screen), instead of waiting for the browser to find it in CSS.
  preload("/imgs/contact/contact-bg.webp", { as: "image", fetchPriority: "high" });

  return (
    <>
      <section
        className="relative w-full overflow-hidden py-44 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/imgs/contact/contact-bg.webp')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/90 z-10"></div>

        {/* Content Container */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center text-white">
          {/* Text Section */}
          <div
            className="w-full md:w-1/2 mb-10 md:mb-0 transform translate-x-0"
            data-aos="fade-right"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Let’s get in touch and make things happen.
            </h1>
            <p className="text-lg md:text-xl max-w-2xl">
              Ready to connect? Just click the button below and fill out a short
              form — we’ll get back to you shortly. Whether you have questions,
              project ideas, or want to explore a collaboration, this is the
              best way to reach us. Let’s build something great together.
            </p>
            <Link
              href="#contact-section"
              className="inline-block bg-transparent border mt-6 border-white text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 hover:text-white hover:border-orange-600 transition"
            >
              Let’s Get Started
            </Link>
          </div>

          {/* Image Section */}
          <div
            className="w-full md:w-1/2 flex justify-center md:justify-end"
            data-aos="fade-left"
          >
            <Image
              width={1000}
              height={1000}
              src="/imgs/contact/contact-main.png"
              alt="About"
              className="max-w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      <section>
        <ContactCards />
      </section>
      <section>
        <Form />
      </section>
    </>
  );
}
