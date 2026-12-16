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
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/xebec" },
  title: "Xebec Case Study: Custom Shopify Plus Checkout Integration",
  description:
    "See how we implemented a custom Shopify Plus checkout for Xebec to provide seamless shipping protection and a better user experience.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/xebec",
  },
  keywords: [
    "Shopify Plus Integration",
    "Checkout Customization",
    "Shipping Protection Tools",
    "E-commerce Web Development",
    "DTC Brand Solutions",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Conversion Rate Increased", target: 20, suffix: "%" },
    { label: "CTR Improved", target: 22, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: 27, suffix: "%" },
    { label: "Page Deployment Time Reduced", target: 35, suffix: "%" },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/xebec-img.png" type="Article" />
      <HeroCaseBanner
        title="Xebec"
        subtitle="Case Study"
        industry="Industry: E-Commerce (Retail / DTC Brands)"
        description="A Custom Shopify Plus Checkout Integration for Seamless Shipping Protection."
        imageSrc="/imgs/case-study/xebec-img.png"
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
                Xebex was running shipping insurance through a third-party app
                (ShipAid) on their Shopify Plus store. Functionally, it worked.
                Strategically, it didn’t. They were paying a fee on every single
                order for something that sat right in the middle of their
                checkout. On top of that, a core revenue and trust element was
                controlled by an external app they didn’t own, couldn’t fully
                customize, and had to rely on for updates and stability.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs11-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The main technical challenge was replacing the third-party
                ShipAid shipping insurance app with a custom Shopify Plus
                checkout integration. The solution needed to maintain a seamless
                checkout experience while giving Xebec full control over its
                shipping protection logic, eliminating per-order insurance fees,
                and ensuring compatibility with Shopify Plus checkout
                limitations.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs11-img2.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs11-img3.png"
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
                As order volume increased, those per-order fees added up fast.
                The team wanted:
              </p>
              <ul
                className="text-black space-y-4 list-disc pl-5 mb-3"
                data-aos="fade-up"
              >
                <li className="text-lg">
                  Full ownership of their insurance logic
                </li>
                <li className="text-lg">
                  Zero third-party dependency at checkout
                </li>
                <li className="text-lg">
                  More flexibility without breaking Shopify Plus constraints
                </li>
              </ul>
              <p className="text-base md:text-lg mb-4">
                In short, they didn’t want a “plugin workaround” for a critical
                part of their business.
              </p>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/cs11-img4.png"
                  alt="case study"
                  fill
                  className="absolute top-0 left-0 w-full h-full rounded-2xl object-cover"
                />
              </div>
              {/* Heading */}
              <h2
                className="text-3xl md:text-4xl font-bold mb-6"
                data-aos="fade-up"
              >
                Results
              </h2>

              {/* Paragraph 3 */}
              <p className="text-base md:text-lg mb-5" data-aos="fade-up">
                The impact was immediate and measurable:
              </p>
              <ul
                className="text-black space-y-4 list-disc pl-5 mb-3"
                data-aos="fade-up"
              >
                <li className="text-lg">
                  100% elimination of third-party insurance fees on every order
                </li>
                <li className="text-lg">
                  Checkout insurance became a fully owned, controllable system
                </li>
                <li className="text-lg">
                  Fewer edge cases and fewer support tickets related to
                  insurance confusion
                </li>
                <li className="text-lg">
                  Improved trust at checkout due to transparent, predictable
                  pricing
                </li>
                <li className="text-lg">
                  Zero reliance on external app updates for a mission-critical
                  flow
                </li>
                <li className="text-lg">
                  Most importantly, Xebex now has a checkout setup that scales
                  with their order volume instead of taxing it.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </>
      <OrangeBar2 counters={customCounters} />
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="XEBEC"
        logo="/imgs/NewBrand-logos/xebex.avif"
        review={
          "Crescentic Digital was a joy to work with. From the ease and speed of communication, to his ability to exceed our expectations on the project deliverable, we recommend him for any Shopify dev project (specifically, ours was tied to developing a private app)."
        }
        logoAlt={"XEBEC Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
