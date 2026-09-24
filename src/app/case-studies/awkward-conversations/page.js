import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: "Awkard Conversations Case Study | Crescentic Digital",
  description:
    "How Crescentic Digital redesigned the Awkard Conversations Shopify experience to improve UX, product discovery, and conversions. Explore the challenge, solution, and measurable results.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/awkward-conversations",
  },
  keywords: [
    "Awkard Conversations",
    "Case Study",
    "E-commerce",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Languages Supported", target: 3},
    { label: "Connected Platforms", target: 5 },
    { label: "Custom Capabilities", target: 10, suffix: "+" },
    { label: "Centeralized Member Portal", target: 1 },
  ];
  return (
    <>
      <HeroCaseBanner
        title="Awkard Conversations"
        subtitle="Case Study"
        industry="Industry: Personalized gift store with 500+ products"
        description="Shopify UX/CRO Redesign  UX, CRO, usability, and overall visual experience."
        imageSrc="/imgs/case-study/Awkard_Main_Hero.png"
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

              {/* Paragraph 1 */}
              <p className="mt-2 text-base md:text-lg mb-6" data-aos="fade-up">
                The existing Awkard Conversations experience had several
                opportunities for improvement across navigation, content
                hierarchy, product discovery, product presentation,
                trust-building elements, and the overall purchase journey.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/Awkard_Challenge.png"
                width={1300}
                height={900}
                alt="Awkard Conversations challenge overview"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                Users needed to process too much information before
                understanding what the brand offered and why they should choose
                a particular product. Important conversion elements were not
                always positioned where users naturally expected them, while the
                mobile experience required a more streamlined approach.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8 max-w-7xl mx-auto">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/Awkard_Challenge_1.png"
                    width={640}
                    height={490}
                    alt="Awkard Conversations challenge detail one"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/Awkard_Challenge_2.png"
                    width={640}
                    height={490}
                    alt="Awkard Conversations challenge detail two"
                    className="object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="bg-white py-12">
          <div className="container mx-auto px-4">
            <div className="w-full text-black">
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Results
              </h2>

              <div
                className="mt-2 space-y-4 text-base md:text-lg leading-relaxed"
                data-aos="fade-up"
              >
                <p>
                  The platform was transformed into a fully customized membership and educational ecosystem designed around the needs of both individual users and partner organizations.                </p>

                <p>
                  The solution provides a structured environment for accessing educational content, managing memberships, discovering resources, and engaging with the Awkward Conversations platform.                </p>

                <p>
                 The platform now supports:
                </p>
              </div>
            </div>
          </div>
        </section>

        <OrangeBar2 counters={customCounters} />

        <section
          className="bg-white py-16"
          style={{ backgroundImage: "url('/imgs/3d-bg-3.png')" }}
        >
          <div className="container mx-auto px-4">
            <div className="w-full  text-black">
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Solution
              </h2>

              {/* Paragraph 1 */}
              <div
                className="mt-2 space-y-4 text-base md:text-lg leading-relaxed"
                data-aos="fade-up"
              >
                <p>
                  To address the platform's functional and scalability requirements, we built Awkward Conversations from the ground up on WordPress with a combination of custom development, membership functionality, integrations, and a tailored frontend experience.
                </p>

                <p>
                  The solution was built around one core principle: create a flexible educational platform that makes it easy for members to access, manage, and engage with the right content.
                </p>
              </div>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mt-6 mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/Awkard_Solution.png"
                  alt="Awkard Conversations solution"
                  fill
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                />
              </div>
              {/* Solution Highlights */}
              <ul
                className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 list-disc list-inside"
                data-aos="fade-up"
              >
                <li className="text-base md:text-lg">
                  <span className="font-semibold">Custom WordPress Development:</span>
                  We developed a custom suite of Awkward Conversations plugins to extend WordPress beyond its standard functionality and support the platform's specific business requirements. The custom development layer works alongside Paid Memberships Pro, creating a flexible membership architecture capable of handling different access levels, gated content, and multi-seat memberships.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                   Membership & Content Gating:{" "}
                  </span>
                  The membership system was configured and extended to control access to educational content and resources based on a user's membership. This provides the foundation for delivering premium educational material while giving administrators greater control over member access and content visibility.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Multilingual Experience:{" "}
                  </span>
                  The platform supports English, Simplified Chinese, and Traditional Chinese, allowing educational content and key user experiences to serve a broader international audience. The multilingual architecture was incorporated into the platform while maintaining a consistent navigation and content experience across languages.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Custom Frontend Experience:{" "}
                  </span>
                  The frontend was developed using Elementor and Hello Elementor, combined with custom theme functionality to provide greater control over the site's layouts and user experience. Rather than relying entirely on off-the-shelf WordPress components, custom functionality was developed where the platform required behavior specific to Awkward Conversations.

                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Article Features & Bookmarking:{" "}
                  </span>
                  We developed custom ArticleFeatures and Bookmark functionality to make educational content more interactive and useful for members. Users can engage with articles, save relevant content for later, and share educational resources through a more personalized content experience.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        imgSrc="/imgs/testimonial/thread_mug_testimonial_image.png"
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}