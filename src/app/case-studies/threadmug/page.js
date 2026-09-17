import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";

export const metadata = {
  title: "ThreadMug Case Study Title",
  description:
    "ThreadMug Case Study Description: One or two sentence summary of the ThreadMug case study for search engines and social sharing.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/threadmug",
  },
  keywords: [
    "ThreadMug",
    "Case Study",
    "E-commerce",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Organic Traffic Growth", target: +26, suffix: "%" },
    { label: "Average Conversion Rate", target: 12.2, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: -35, suffix: "%" },
    { label: "Lift in Multi-Location Lead Distribution", target: 20.4, suffix: "%" },
  ];
  return (
    <>
      <HeroCaseBanner
        title="ThreadMug"
        subtitle="Case Study"
        industry="Industry: Personalized gift store with 500+ products"
        description="Shopify UX/CRO Redesign  UX, CRO, usability, and overall visual experience."
        imageSrc="/imgs/case-study/thread_mug.png"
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
                The existing Shopify experience had several opportunities for improvement across navigation, content hierarchy, product discovery, product presentation, trust-building elements, and the overall purchase journey.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/thread_mug_challenge_image_main.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                Users needed to process too much information before understanding what the brand offered and why they should choose a particular product. Important conversion elements were not always positioned where users naturally expected them, while the mobile experience required a more streamlined approach. The challenge was to improve the experience without making the interface feel overly complicated or visually crowded.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8 max-w-7xl mx-auto">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/thread_mug_challenge_image1.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/thread_mug_challenge_image2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
              </div>

              {/* Results Heading */}
              <h2
                className="pt-12 text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Results
              </h2>

              {/* Results Paragraph */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                The final redesign transformed the Shopify store into a more structured, user-focused, and conversion-oriented e-commerce experience. The project demonstrates how UX design and CRO can work together — using visual design not only to make a website look better, but to help users understand the brand, discover products, build confidence, and move naturally toward purchase. The redesign provides a stronger foundation for future optimization, A/B testing, content improvements, and ongoing conversion growth.
              </p>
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
              <p className="mt-2 text-base md:text-lg mb-4" data-aos="fade-up">
                To address the UX and conversion challenges, I redesigned the Shopify experience around a clearer customer journey, stronger visual hierarchy, improved product discovery, and conversion-focused interactions. 
                The solution was built around one core principle: make it easier for users to understand, trust, and purchase the product. I restructured the homepage to immediately communicate the brand's value proposition and guide users toward key shopping actions.
              </p>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/thread_mug_solution_image.png"
                  alt="case study"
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
                  <span className="font-semibold">Improved Navigation: </span>
                  We reorganized categories, improved menu hierarchy, and made
                  search and shopping actions more accessible. The goal was to
                  reduce unnecessary clicks and make product discovery feel
                  effortless.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Conversion-Focused Product Pages:{" "}
                  </span>
                  Important information such as product imagery, price,
                  variants, benefits, reviews, shipping details, returns, and
                  CTAs was given stronger hierarchy. The primary Add to Cart /
                  Buy Now action was made highly visible so users always know
                  what the next step is.
                </li>
                <li className="text-base md:text-lg">
                  <span className="font-semibold">
                    Mobile-First Optimization:{" "}
                  </span>
                  I established a stronger visual hierarchy using typography,
                  spacing, imagery, cards, and CTA placement.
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
        imgSrc="/imgs/testimonial/thread_mug_testimonial_image.png"
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
