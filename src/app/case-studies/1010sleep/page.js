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
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/1010sleep" },
  title: "Shopify CRO & PDP Optimization | Crescentic Digital",
  description:
    "See how Crescentic Digital optimized 1010 Sleep's Shopify store with better product pages, subscription UX, mobile responsiveness, and conversion focus.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/1010sleep",
  },
  keywords: ["1010 Sleep", "Case Study", "E-commerce"],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Organic Traffic Growth", target: 28, suffix: "%" },
    { label: "Average Conversion Rate", target: 15.2, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: -30, suffix: "%" },
    {
      label: "Lift in Multi-Location Lead Distribution",
      target: 22.4,
      suffix: "%",
    },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/1010sleep.webp" type="Article" />
      <HeroCaseBanner
        title="1010 Sleep"
        subtitle="Case Study"
        industry="Industry: Health & Wellness"
        description=""
        platform="Platform: Shopify"
        projectType="Project Type: E-commerce Website Design & CRO"
        Multilingual="Multilingual: English"
        imageSrc="/imgs/case-study/1010sleep.webp"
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
                10/10 Sleep needed a more effective e-commerce experience that
                could communicate product benefits, build customer trust, and
                encourage subscription purchases.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/1010sleep-challenge-img.webp"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The existing customer journey required improvements to the
                product detail page, purchase options, and overall shopping
                experience without rebuilding the entire website.
              </p>
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The main challenge was to make product information easier to
                understand, establish a clearer distinction between subscription
                and one-time purchases, and reduce friction throughout the
                buying journey, particularly on mobile devices.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8 max-w-7xl mx-auto">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/1010sleep-challenge-1.webp"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/1010sleep-challenge-2.webp"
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
                  The project delivered a cleaner, more intuitive, and
                  conversion-focused shopping experience for 10/10 Sleep.
                  Improved product information, clearer purchase options, and
                  stronger subscription visibility help customers understand the
                  offering and navigate the buying process more confidently.
                </p>

                <p>
                  The updated experience establishes a stronger foundation for
                  subscription-led sales, improves mobile usability, and makes
                  the overall storefront feel more consistent and trustworthy.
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
                  We reviewed the complete customer journey and identified
                  opportunities to improve usability, product clarity, and
                  conversion-focused design. We then redesigned key sections and
                  implemented the improvements directly in Shopify.
                </p>

                <ul
                  className="grid grid-cols-1  gap-8 mb-8 list-disc list-outside pl-5"
                  data-aos="fade-up"
                >
                  <li>
                    <b>Subscription optimization:</b> Redesigned the product
                    page subscription section to prioritize Subscribe & Save and
                    clarify the difference between subscription and one-time
                    purchases.
                  </li>
                </ul>
              </div>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mt-6 mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/1010sleep-solution.webp"
                  alt="case study"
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
                    Product page improvements:{" "}
                  </span>
                  Enhanced ingredient and dosage transparency, product benefits,
                  and comparison sections.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Conversion-focused design:{" "}
                  </span>
                  Improved homepage calls to action and reorganized key sections
                  to guide customers toward purchasing.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">Sticky Add to Cart: </span>
                  Added a persistent purchase action to make buying more
                  convenient while browsing.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">Mobile experience: </span>
                  Improved responsiveness, typography, spacing, and overall
                  usability across smaller screens.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">Store refinement: </span>
                  Addressed cart and About page issues, reviewed policy content,
                  and optimized images and performance-related elements.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="10/10 Sleep"
        logo="/imgs/NewBrand-logos/1010sleep-logo.webp"
        // className={"min-h-[400px]"}
        review={
          "Crescentic digital is very proactive. Speaks and communicates clearly. A great addition to any team."
        }
        logoAlt={"1010 Sleep Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
