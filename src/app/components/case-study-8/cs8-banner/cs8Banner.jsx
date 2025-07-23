"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";

const Cs4Banner = () => {
  return (
    <>
      <section className="cs4-banner">
        <div className="cs4-content container">
          <div className="row align-items-xl-end align-items-xl-center align-items-md-center">
            <div className="col-lg-4 col-md-6 col-sm-12 text-white">
              <h6 className="text-white">Case Study</h6>
              <h1 className="main-heading2" data-aos="fade-up">
                Healthy Choices
              </h1>
              <p className="mt-2 fs-6 fw-bold">
                Industry: Health & Wellness – Ready-to-Eat Meal Prep & Delivery
              </p>
              <p className="fs-5 mt-2 mb-3">
                Design and Develop a Website in English and Arabic and Mobile
                Application with proper UX & UI Design.
              </p>

              <Link
                href="/contact#contact-section"
                className="custom-btn wave-btn text-decoration-none"
              >
                Contact Us
              </Link>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12 text-end">
              <Image
                src="/imgs/case-study/healthy-choices-title.png"
                width={800}
                height={500}
                className="object-fit-cover main-cs-img ml-110 rounded"
                alt="Hero Image"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cs4Banner;
