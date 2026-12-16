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
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/olaroma" },
  title: "Olaroma Shopify UX & CRO Redesign Case Study | Crescentic Digital",
  description:
    "See how Crescentic Digital redesigned Olaroma's Shopify product pages to improve UX, product storytelling, purchase confidence, and conversions.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/olaroma",
  },
  keywords: ["Olaroma", "Case Study", "E-commerce"],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Organic Traffic Growth", target: +27, suffix: "%" },
    { label: "Average Conversion Rate", target: 13.4, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: -30, suffix: "%" },
    {
      label: "Lift in Multi-Location Lead Distribution",
      target: 22.4,
      suffix: "%",
    },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/Olaroma_hero.png" type="Article" />
      <HeroCaseBanner
        title="Olaroma"
        subtitle="Case Study"
        industry="Industry: E-commerce experience built around menswear"
        description="Conversion Rate Optimization (CRO), product storytelling, usability, and purchase confidence"
        imageSrc="/imgs/case-study/Olaroma_hero.png"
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
                The product page contained valuable information, but there was
                an opportunity to make the overall purchasing journey more
                focused and conversion-oriented. The challenge was to reorganize
                the page so these questions could be answered quickly without
                overwhelming the user.{" "}
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/Olaroma_challenge_main.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The redesign focused on improving the hierarchy of product
                information, strengthening the purchase experience, reducing
                friction, and strategically placing trust and supporting content
                throughout the page.{" "}
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8 max-w-7xl mx-auto">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/Olaroma_challenge_image2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/Olaroma_challenge_image1.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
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
              {/* Results Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Results
              </h2>

              {/* Results Paragraph */}
              <div
                className="space-y-4 text-base md:text-lg leading-relaxed"
                data-aos="fade-up"
              >
                <p>
                  The Olaroma product page redesign creates a more focused,
                  informative, trustworthy, and conversion-oriented shopping
                  experience. The new structure helps customers quickly
                  understand the product, explore its benefits, validate their
                  decision through social proof, access important information,
                  and move toward purchase with less friction.
                </p>

                <p>
                  The project demonstrates how thoughtful PDP UX + CRO strategy
                  can turn a standard product page into a structured conversion
                  experience.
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
                  The solution was to redesign the product detail page around
                  the customer's decision-making process. The above-the-fold
                  section was redesigned to communicate the most important
                  product information immediately.
                </p>

                <p>
                  He product's core value was brought closer to the top of the
                  page. Instead of requiring users to read lengthy descriptions
                  before understanding the product, key benefits were presented
                  in a concise and scannable format.
                </p>
              </div>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mt-6 mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/Olaroma_solution_image.png"
                  alt="case study"
                  fill
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                />
              </div>
              {/* Solution Highlights */}
              <ul
                className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 list-disc list-outside pl-5"
                data-aos="fade-up"
              >
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Conversion-Focused CTA:{" "}
                  </span>
                  The primary purchase CTA was redesigned to become one of the
                  strongest visual elements on the page. CTA placement,
                  hierarchy, sizing, and supporting information were optimized
                  to make the purchase action clear.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Benefits & Product Details:{" "}
                  </span>
                  Instead of presenting product information as large blocks of
                  text, the content was reorganized into structured sections.
                  Important information such as features, benefits,
                  specifications, usage instructions, ingredients/materials.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Product Image Experience:{" "}
                  </span>
                  Product imagery was given greater visual importance because
                  customers cannot physically interact with the product online.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Review Section Optimization:{" "}
                  </span>
                  Reviews were redesigned as a conversion-supporting component
                  rather than simply a block at the bottom of the page.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="Olaroma"
        logo="/imgs/NewBrand-logos/olaroma-logo-2.webp"
        review={
          "Crescentic digital is very proactive. Speaks and communicates clearly. A great addition to any team."
        }
        logoAlt={"Olaroma Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
