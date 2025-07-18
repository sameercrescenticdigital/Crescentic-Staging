"use client";

import Image from "next/image";
import React from "react";

const LongSection2 = () => {
  return (
    <>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="w-full text-black">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              data-aos="fade-up"
            >
              Challenge
            </h2>

            {/* Paragraph 1 */}
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              Healthy Choice has a large following of loyal customers who
              enjoyed their chef-prepared, healthy meals. Customers had to place
              their orders on a PC because they lacked a mobile app. Mobile
              users found this difficult, which decreased client retention and
              number of orders.
            </p>

            {/* Image 1 */}
            <Image
              src="/imgs/case-study/cs8-img1.png"
              width={1300}
              height={700}
              className="object-cover w-full rounded-2xl my-6"
              alt="Hero Image"
              data-aos="zoom-in"
            />

            {/* Paragraph 2 */}
            <p className="text-base md:text-lg mb-10" data-aos="fade-up">
              Moreover, their system lacked a meal delivery function. It was
              difficult for customers to track their orders or select delivery
              windows. In order for Healthy Choice to expand into new locations
              more quickly, they required a simple and complete interface that
              allowed users to explore meals, select delivery days and manage
              subscriptions.
            </p>

            {/* Two Images Side-by-Side */}
            <div className="grid md:grid-cols-2 gap-6" data-aos="fade-up">
              <Image
                src="/imgs/case-study/cs8-img2.png"
                width={640}
                height={490}
                className="object-cover w-full rounded-2xl"
                alt="Hero Image"
              />
              <Image
                src="/imgs/case-study/cs8-img3.png"
                width={640}
                height={490}
                className="object-cover w-full rounded-2xl"
                alt="Hero Image"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LongSection2;
