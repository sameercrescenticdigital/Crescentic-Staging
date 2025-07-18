"use client";

import Image from "next/image";
import React from "react";

const CenterSection3 = () => {
  return (
    <>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-black text-center">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              data-aos="fade-up"
            >
              Solution
            </h2>

            {/* Paragraphs */}
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              A clever and user-friendly mobile application was created
              specifically for Healthy Choice by Crescentic Digital. Consumers
              can now use their phones to order meals, look through weekly menus
              and have it delivered right to their homes. The app also makes it
              easier to start, stop or change meal plans.
            </p>
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              We included useful features like push notifications for new menus
              or promotions, delivery tracking and adaptable delivery days.
              Admin interface helps Healthy Choice to easily edit meals, manage
              orders and control delivery zones. The app improves the user
              experience and also helps Healthy Choice to stand out in a
              competitive market and boost its growth.
            </p>

            {/* Video */}
            <div
              className="relative pb-[56.25%] h-0 overflow-hidden rounded-2xl mb-10"
              data-aos="zoom-in"
            >
              <video
                controls
                className="absolute top-0 left-0 w-full h-[90%] rounded-2xl object-cover"
              >
                <source src="/videos/Healthy-choices.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* List Heading */}
            <h4
              className="text-left text-xl md:text-2xl font-bold mb-4"
              data-aos="fade-up"
            >
              Key Solution Highlights:
            </h4>

            {/* List */}
            <ul
              className="text-left text-base md:text-lg list-disc pl-5 space-y-2"
              data-aos="fade-up"
            >
              <li>
                For easy ordering and delivery of nutritious meals, a custom
                mobile app was created.
              </li>
              <li>
                Delivery system connected with user preferences, customizable
                scheduling and real-time tracking.
              </li>
              <li>
                Smart suggestions and customized meal programs boost customer
                happiness and loyalty.
              </li>
              <li>
                Customer service, order management and menu revisions are made
                simple using the admin interface.
              </li>
              <li>
                Push alerts boost interaction and encourage regular purchases.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection3;
