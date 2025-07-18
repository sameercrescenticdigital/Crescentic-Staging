"use client";

import Image from "next/image";
import React from "react";

const CenterSection = () => {
  return (
    <>
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="w-full text-center text-black">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              data-aos="fade-up"
            >
              Solution
            </h2>

            {/* Paragraphs */}
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              Crescentic Digital created special Android and iOS apps that fit
              the unique needs of the Takaful industry. These apps were designed
              from scratch to make sure they worked smoothly on all phones. The
              goal was to give users a helpful, simple, and secure digital
              experience.
            </p>
            <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
              We added a secure login system so that only the right users could
              access their accounts. This helped protect sensitive personal and
              policy information. Customers could log in easily and safely,
              knowing their details were safe, even while using public Wi-Fi or
              different devices.
            </p>
            <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
              The app also showed full policy information in a clean and clear
              layout. Users could check their coverage, payment history, and
              policy terms anytime. This removed the need to visit branches or
              call support for basic questions, saving time and effort for
              everyone.
            </p>

            {/* Optional Video Placeholder - commented */}
            {/*
          <div className="relative w-full pb-[56.25%] mb-8" data-aos="fade-up">
            <video
              controls
              className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
            >
              <source src="/videos/Eskills-casestudy.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          */}

            {/* Static Image instead of video */}
            <Image
              src="/imgs/case-study/video-title.png"
              width={1300}
              height={500}
              alt="Hero Image"
              data-aos="fade-up"
              className="w-full h-auto object-cover rounded-xl mt-4 mb-8"
            />

            {/* Paragraphs */}
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              One of the most important features was real-time claim tracking.
              Customers could submit a claim and follow every step of the
              process through the app. They received updates, documents, and
              messages directly, making everything faster and more transparent
              for both users and the company.
            </p>
            <p className="text-base md:text-lg mb-5" data-aos="fade-up">
              To complete the experience, we built in live chat and support
              tools. These helped users connect with the customer service team
              quickly. Whether it was a question, complaint, or claim help,
              support was always available—making the app a full solution in
              their hands.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CenterSection;
