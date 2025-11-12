import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: " PitStopArabia Magento Store Scales Tire Sales in UAE ",
  description:
    "See how PitStopArabia built a fast, flexible Magento store with real-time inventory, smart filters and multi-vendor support to boost tire sales and trust.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/pitstop-arabia/",
  },
  keywords: [
    "PitStopArabia case study",
    "Magento tire store",
    "automotive eCommerce",
    "multi-vendor marketplace",
    "real-time inventory",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Load Time", target: 3, suffix: "s" },
    { label: "Reduction  Support Queries", target: 50, suffix: "%" },
    { label: "Satisfaction Rating", target: 4.6 },
    { label: "Multi-location Booking", target: 65, suffix: "%" },
    { label: "Boost Mobile Traffic", target: 80, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="PitStopArabia’s"
        subtitle="Case Study"
        industry="Industry: Automotive – Tire Retail & Services"
        description="   Revamping PitStopArabia’s Online Tire Marketplace with Scalable
                Magento eCommerce Development"
        imageSrc="/imgs/case-study/Pitstoparabia-img.png"
        ctaText="Contact Us"
        ctaLink="/contact#contact-section"
      />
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
              <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
                PitStopArabia needed a strong online store to handle many tire
                products and services across the UAE. Their old system couldn’t
                keep up with growing customer needs. They wanted an eCommerce
                platform that could manage large inventories, work fast, and
                give customers a smooth and simple shopping experience.
              </p>

              {/* Main Image */}
              <Image
                src="/imgs/case-study/cs5-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="w-full h-auto object-cover rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                One big challenge was setting up smart filters so users could
                easily find the right tires. They also needed real-time stock
                updates, so customers only saw available products. Scheduling
                services like tire installation and balancing had to be quick
                and simple, with clear options for time and location choices.
              </p>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-10" data-aos="fade-up">
                PitStopArabia also required support for multiple payment methods
                like cards, wallets, and cash on delivery. They wanted flexible
                delivery options for home, store pickup, or garage visits.
                Building a system that connected all these features smoothly
                helped boost customer trust, improve user experience, and grow
                their online tire business.
              </p>

              {/* Two-column Images */}
              <div
                className="flex flex-col md:flex-row md:items-start gap-8"
                data-aos="fade-up"
              >
                <div className="md:w-1/2 w-full">
                  <Image
                    src="/imgs/case-study/cs5-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full">
                  <Image
                    src="/imgs/case-study/cs5-img3.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />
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

              {/* Paragraph 1 */}
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                Crescentic Digital created a powerful online store using Magento
                for PitStopArabia. It was custom-built to handle their wide
                range of tires and services. The platform made it easy for users
                to search for tires by vehicle, brand, or size, giving them a
                smooth and fast experience.
              </p>

              {/* Paragraph 2 */}
              <p className="mt-2 text-base md:text-lg mb-8" data-aos="fade-up">
                We added real-time stock updates and dynamic pricing, so
                customers always saw correct details. The system helped avoid
                out-of-stock issues and pricing confusion. This kept the
                shopping process easy and clear. It also allowed PitStopArabia’s
                team to manage thousands of products quickly without delays or
                errors in updates.
              </p>

              {/* Video Embed */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <video
                  controls
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                >
                  <source src="/videos/Pitstoparabia.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                The solution also supported multiple vendors and service
                locations across the UAE. Customers could book services at their
                chosen garage or location. We integrated several payment methods
                and flexible delivery options. The full system worked smoothly
                to improve speed, reliability, and overall user satisfaction for
                PitStopArabia’s growing business.
              </p>
            </div>
          </div>
        </section>
      </>
      <TestimonialCarousel />
      <BlogCards />
      <Contactsec />
    </>
  );
}
