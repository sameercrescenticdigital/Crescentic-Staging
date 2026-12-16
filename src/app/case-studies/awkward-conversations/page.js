import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/awkward-conversations" },
  title: "Awkward Conversations Case Study | Crescentic Digital",
  description:
    "How Crescentic Digital redesigned the Awkward Conversations Shopify store to improve UX, product discovery, and conversions. See the results.",
  alternates: {
    canonical:
      "https://www.crescenticdigital.com/case-studies/awkward-conversations",
  },
  keywords: ["Awkward Conversations", "Case Study", "E-commerce"],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Languages Supported", target: 3 },
    { label: "Connected Platforms", target: 5 },
    { label: "Custom Capabilities", target: 10, suffix: "+" },
    { label: "Centeralized Member Portal", target: 1 },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/Awkard_Main_Hero.png" type="Article" />
      <HeroCaseBanner
        title="Awkward Conversations"
        subtitle="Case Study"
        industry="Industry: Education & Professional Development"
        platform="Platform: WordPress"
        projectType="Project Type: Membership & Educational Content Platform"
        Multilingual="Multilingual: English, Simplified Chinese & Traditional Chinese"
        imageSrc="/imgs/case-study/Awkard_Main_Hero.png"
        description=""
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
                Awkward Conversations required a digital platform capable of
                delivering structured educational content while supporting a
                flexible membership model, multilingual experiences, gated
                resources, and personalized user access.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/Awkard_Challenge.png"
                width={1300}
                height={900}
                alt="Awkward Conversations challenge overview"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The platform needed to serve different types of members while
                keeping the experience simple and intuitive. Users needed to be
                able to access their content, manage their memberships, save and
                share articles, explore resources, and interact with different
                areas of the platform from a centralized account experience.
              </p>
              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The project also required integration with multiple third-party
                services, including Stripe, HubSpot, Google OAuth, SMTP
                services, and an external assessment platform. The challenge was
                to bring these systems together within a scalable WordPress
                architecture while maintaining a consistent and user-friendly
                experience.
              </p>
              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8 max-w-7xl mx-auto">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/Awkard_Challenge_1.png"
                    width={640}
                    height={490}
                    alt="Awkward Conversations challenge detail one"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/Awkard_Challenge_2.png"
                    width={640}
                    height={490}
                    alt="Awkward Conversations challenge detail two"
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
                  The platform was transformed into a fully customized
                  membership and educational ecosystem designed around the needs
                  of both individual users and partner organizations.{" "}
                </p>

                <p>
                  The solution provides a structured environment for accessing
                  educational content, managing memberships, discovering
                  resources, and engaging with the Awkward Conversations
                  platform.{" "}
                </p>

                <p>The platform now supports:</p>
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
                  To address the platform's functional and scalability
                  requirements, we built Awkward Conversations from the ground
                  up on WordPress with a combination of custom development,
                  membership functionality, integrations, and a tailored
                  frontend experience.
                </p>

                <p>
                  The solution was built around one core principle:{" "}
                  <b>
                    create a flexible educational platform that makes it easy
                    for members to access, manage, and engage with the right
                    content.
                  </b>
                </p>
              </div>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mt-6 mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/Awkard_Solution.png"
                  alt="Awkward Conversations solution"
                  fill
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                />
              </div>
              {/* Solution Highlights */}
              <ul
                className="grid grid-cols-1  gap-8 mb-8 list-disc list-outside pl-5"
                data-aos="fade-up"
              >
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Custom WordPress Development:{" "}
                  </span>
                  We developed a custom suite of Awkward Conversations plugins
                  to extend WordPress beyond its standard functionality and
                  support the platform's specific business requirements. The
                  custom development layer works alongside Paid Memberships Pro,
                  creating a flexible membership architecture capable of
                  handling different access levels, gated content, and
                  multi-seat memberships.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Membership & Content Gating:{" "}
                  </span>
                  The membership system was configured and extended to control
                  access to educational content and resources based on a user's
                  membership. This provides the foundation for delivering
                  premium educational material while giving administrators
                  greater control over member access and content visibility.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Multilingual Experience:{" "}
                  </span>
                  The platform supports English, Simplified Chinese, and
                  Traditional Chinese, allowing educational content and key user
                  experiences to serve a broader international audience. The
                  multilingual architecture was incorporated into the platform
                  while maintaining a consistent navigation and content
                  experience across languages.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Custom Frontend Experience:{" "}
                  </span>
                  The frontend was developed using Elementor and Hello
                  Elementor, combined with custom theme functionality to provide
                  greater control over the site's layouts and user experience.
                  Rather than relying entirely on off-the-shelf WordPress
                  components, custom functionality was developed where the
                  platform required behavior specific to Awkward Conversations.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Article Features & Bookmarking:{" "}
                  </span>
                  We developed custom ArticleFeatures and Bookmark functionality
                  to make educational content more interactive and useful for
                  members. Users can engage with articles, save relevant content
                  for later, and share educational resources through a more
                  personalized content experience.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="Awkward Conversations"
        logo="/imgs/NewBrand-logos/awkward-logo.webp"
        review={
          "Crescentic digital is very proactive. Speaks and communicates clearly. A great addition to any team."
        }
        logoAlt={"Awkward Conversations Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
