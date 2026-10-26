/* eslint-disable react/no-unescaped-entities */

import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import Image from "next/image";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " Empowering Takaful Users with Custom Mobile Apps",
  description:
    "Discover how Salaam Takaful enhanced digital access with secure mobile apps, reducing support calls and speeding claims via real-time tracking and live chat.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/salam-takaful",
  },
  keywords: [
    "Salam Takaful case study",
    "Takaful mobile app",
    "digital insurance access",
    "real-time claim tracking",
    "secure insurance app",
  ],
};

export default function CasestudyPage() {
  return (
    <>
      <HeroCaseBanner
        title=" Salam Takaful"
        subtitle="Case Study"
        industry="Industry: Islamic Insurance (Takaful) / Financial"
        description="Empowering Digital Insurance Access with Custom Mobile Apps for
                Salaam Takaful"
        imageSrc="/imgs/case-study/takaful.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
      <>
        <section className="bg-gray-100 py-16">
          <div className="container mx-auto px-4">
            <div className="w-full text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Challenge
              </h2>

              {/* Paragraph */}
              <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
                To simplify things for their clients, Salaam Takaful decided to
                digitize services. A mobile app was in development to help users
                manage their policies, claim insurances, or get support anytime
                they needed. People wouldn't have to go into the offices anymore
                and could seek assistance directly from their phones.
              </p>

              {/* Image */}
              <Image
                src="/imgs/case-study/cs1-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="w-full h-auto object-cover rounded-xl mb-6"
              />

              {/* Paragraph */}
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                The goal was customer satisfaction and time utility
                optimization. Salaam Takaful wanted to provide more control and
                ease to users by offering services through the mobile platform.
                Everything from updating policies to submitting claims could now
                be accomplished with a few taps, creating a more efficient,
                intelligent, and less intimidating insurance experience.
              </p>

              {/* Two Column Row */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                {/* Left Column (List) */}
                <div
                  className="md:w-1/2 w-full bg-gray-100 p-6 rounded-xl"
                  data-aos="fade-up"
                >
                  <h3 className="text-2xl font-semibold mb-4">
                    Key Solution Highlights
                  </h3>
                  <ul className="list-disc list-outside pl-5 space-y-3 text-base md:text-lg">
                    <li>
                      Slow loading speed and crashes during app use affecting
                      smooth customer experience.
                    </li>
                    <li>
                      Risk of data leaks, hacking, or misuse of private customer
                      and financial information.
                    </li>
                    <li>
                      Duplicate claim entries, delays, and errors in the policy
                      or claim submission process.
                    </li>
                    <li>
                      Unresolved bugs and poor features due to lack of response
                      to user feedback.
                    </li>
                    <li>
                      Slow support replies through in-app chat, reducing user
                      trust and satisfaction.
                    </li>
                    <li>
                      Frequent downtimes or poor compatibility across devices
                      causing limited access or broken features.
                    </li>
                  </ul>
                </div>

                {/* Right Column (Image) */}
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs1-img2.png"
                    width={640}
                    height={540}
                    alt="Hero Image"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="py-16"
          style={{ backgroundImage: "url('/imgs/3d-bg-3.png')" }}
        >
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
                the unique needs of the Takaful industry. These apps were
                designed from scratch to make sure they worked smoothly on all
                phones. The goal was to give users a helpful, simple, and secure
                digital experience.
              </p>
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                We added a secure login system so that only the right users
                could access their accounts. This helped protect sensitive
                personal and policy information. Customers could log in easily
                and safely, knowing their details were safe, even while using
                public Wi-Fi or different devices.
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
      <OrangeBar2 />
      <TestimonialCarousel bgColor="bg-black" textColor="text-white" />
      <BlogCards />
      <Contactsec />
    </>
  );
}
