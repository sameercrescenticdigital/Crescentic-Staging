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
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/heddels-shop" },
  title: "Shopify UX & CRO Case Study | Crescentic Digital",
  description:
    "Discover how Crescentic Digital redesigned Heddels Shop's Shopify store with better product discovery, premium UX, streamlined checkout, and CRO-focused design.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/heddels-shop",
  },
  keywords: ["Heddels Shop", "Case Study", "E-commerce"],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Organic Traffic Growth", target: +28, suffix: "%" },
    { label: "Average Conversion Rate", target: 15.2, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: -32, suffix: "%" },
    {
      label: "Lift in Multi-Location Lead Distribution",
      target: 24.4,
      suffix: "%",
    },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/hebbel_main_hero.png" type="Article" />
      <HeroCaseBanner
        title="Heddels Shop"
        subtitle="Case Study"
        industry="Industry: E-commerce experience built around menswear"
        description="UX strategy, CRO principles, editorial-style visual design, and responsive e-commerce patterns"
        imageSrc="/imgs/case-study/hebbel_main_hero.png"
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
                The existing shopping experience had an opportunity to better
                connect the brand's strong editorial identity with the needs of
                an e-commerce customer. Users need to quickly understand what
                products are available, why a particular product is worth
                considering, how it compares with alternatives,
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/Hebbel_challenge_main_image.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                and what makes the retailer trustworthy. The challenge was to
                improve conversion without making the website feel like a
                generic e-commerce store. The goal was to create a shopping
                experience that feels premium, informative, and effortless.
              </p>

              {/* Two Column Images + Before/After */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                <div data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/hebbel_challenge_image1.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                  <div className="flex items-center justify-center gap-3 -mt-14">
                    <span className="flex items-center justify-center w-[76px] h-[24px] bg-black text-white text-sm font-bold leading-none rounded-[3px]">
                      Before
                    </span>

                    <span className="text-sm md:text-base font-bold leading-none text-black whitespace-nowrap">
                      21-June to 20-July 2026
                    </span>
                  </div>
                </div>
                <div data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/hebbel_challenge_image2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                  <div className="flex items-center justify-center gap-3 -mt-14">
                    <span className="flex items-center justify-center w-[76px] h-[24px] bg-black text-white text-sm font-bold leading-none rounded-[3px]">
                      After
                    </span>

                    <span className="text-sm md:text-base font-bold leading-none text-black whitespace-nowrap">
                      21-July to 20-Aug 2026
                    </span>
                  </div>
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
                  The redesigned Shop Heddels experience creates a stronger
                  connection between brand storytelling and e-commerce
                  conversion. The new UX makes it easier for users to discover
                  products, understand their value, evaluate options, build
                  trust, and move toward purchase.
                </p>

                <p>
                  Rather than sacrificing the editorial character of the brand
                  for conversion, the redesign uses that editorial strength as
                  part of the CRO strategy. The result is a premium,
                  content-rich, conversion-focused e-commerce experience
                  designed to support both brand engagement and commercial
                  performance.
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

              <div
                className="mt-2 space-y-6 text-base md:text-lg leading-relaxed"
                data-aos="fade-up"
              >
                <p>
                  The redesign focused on creating a clearer relationship
                  between content, products, and conversion. Instead of treating
                  the website purely as an online store, the solution uses the
                  brand's editorial strengths to help customers make more
                  confident purchasing decisions.
                </p>

                <p>
                  The homepage was restructured to create a stronger first
                  impression while immediately directing users toward relevant
                  shopping journeys. Each section has a specific purpose within
                  the customer journey rather than simply filling the page with
                  content.
                </p>
              </div>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mt-6 mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/hebbel_solution_image.png"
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
                    Improved Product Discovery:{" "}
                  </span>
                  Product discovery was redesigned to help customers find
                  relevant products faster. Category navigation and collection
                  pages were organized around clear shopping intent, allowing
                  users to browse based on product type, style, brand, or other
                  relevant attributes.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Stronger Product Storytelling:{" "}
                  </span>
                  Because Heddels has a strong editorial identity, product
                  storytelling became an important part of the solution. Instead
                  of relying only on standard product descriptions, the design
                  creates opportunities to communicate the craft.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">Product Page CRO: </span>
                  The product page became one of the primary conversion-focused
                  areas of the redesign. The layout was reorganized so that the
                  most important purchase information is immediately accessible.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Simplified Cart Experience:{" "}
                  </span>
                  The cart was redesigned to remove unnecessary distractions and
                  make the checkout journey more straightforward.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="Heddels Shop"
        logo="/imgs/NewBrand-logos/heddels logo.webp"
        review={
          "Working with Crescentic digital on our Shop Heddels redesign was a great experience. He brought a strong UX and CRO mindset to the project, improving the overall shopping journey while keeping the brand’s editorial character intact. The new design feels cleaner, more intuitive, and much more conversion-focused."
        }
        logoAlt={"Heddels Shop Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
