import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/xebec-extend" },
  title: " Xebec Extend: Custom API Integration For Shopify Plus Bundles",
  description:
    "Explore our Xebec Extend project featuring custom API integrations for Shopify Plus bundles and enhanced shipping protection for retail brands.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/case-studies/xebec-extend",
  },
  keywords: [
    "Shopify API Integration",
    "Product Bundle Optimization",
    "Custom Web Development",
    "E-commerce Retail Solutions",
    "Shipping Protection API",
  ],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Conversion Rate Increased", target: 18, suffix: "%" },
    { label: "CTR Improved", target: 22, suffix: "%" },
    { label: "Cart Abandonment Reduced", target: 27, suffix: "%" },
    { label: "Page Deployment Time Reduced", target: 35, suffix: "%" },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/xebec-extend-title.png" type="Article" />
      <HeroCaseBanner
        title="Xebec Extend"
        subtitle="Case Study"
        industry="Industry: E-Commerce (Retail / DTC Brands)"
        description="Custom Extend API Integration for Shopify Plus Bundles for Seamless Shipping Protection."
        imageSrc="/imgs/case-study/xebec-extend-title.png"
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
                Xebec wanted to offer Extend protection plans for both single
                products and bundled items on their Shopify Plus store. The
                problem? The standard Extend SDK only supported individual
                products, not bundles, and its default modal didn’t match the
                site’s branding or checkout flow.
              </p>

              {/* Image 1 */}
              <Image
                src="/imgs/case-study/cs12-img1.png"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                This created a complex situation:
              </p>
              <ul
                className="text-black space-y-4 list-disc pl-5 mb-3"
                data-aos="fade-up"
              >
                <li className="text-lg">
                  Bundled products couldn’t display combined warranty options
                  correctly, limiting upsell opportunities
                </li>
                <li className="text-lg">
                  Checkout experience risked confusion and cart abandonment due
                  to UI mismatches and repetitive prompts
                </li>
                <li className="text-lg">
                  Integration needed to work flawlessly with Shopify’s dynamic
                  cart and variable pricing system
                </li>
              </ul>

              <p className="text-base md:text-lg mb-4">
                They needed a solution that could handle multi-product logic,
                backend API constraints, and frontend UI design
                simultaneously—all without relying on the default Extend modal.
              </p>

              {/* Two Column Images */}
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs12-img3.png"
                    width={640}
                    height={490}
                    alt="Hero Image"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div className="md:w-1/2 w-full" data-aos="fade-up">
                  <Image
                    src="/imgs/case-study/cs12-img2.png"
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
                We delivered a custom API-level integration with Extend, handling
                everything end-to-end: Designed a custom modal that opens
                automatically when qualifying products or bundles are in the
                cart. Fetched warranty offers dynamically via Extend API for
                every product in a bundle, then calculated and displayed totals
                accurately. Managed Shopify’s variable pricing for bundle
                components so selected plans added to the cart correctly Built
                branded UI and UX, replacing Extend’s default modal while
                maintaining backend compatibility.
              </p>

              {/* Img */}
              <div
                className="relative w-full pb-[56.25%] mb-8"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/cs12-img4.png"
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

              <ul
                className="text-black space-y-4 list-disc pl-5 mb-3"
                data-aos="fade-up"
              >
                <li className="text-lg">
                  Bundles and individual products fully supported for protection
                  plans
                </li>
                <li className="text-lg">
                  Branded, polished modal that feels native to the site
                </li>
                <li className="text-lg">
                  Accurate, dynamic pricing for all warranty plans
                </li>
                <li className="text-lg">
                  Reduced errors and support tickets thanks to precise backend
                  integration
                </li>
                <li className="text-lg">
                  Multi-theme deployment allowed seamless scaling for sales
                  campaigns
                </li>
                <li className="text-lg">
                  Delivered efficiently, with QA and live support during
                  deployment to ensure reliability
                </li>
                <li className="text-lg">
                  Xebec now has a robust, scalable, and fully controlled
                  solution that handles complexity while improving conversions
                  and customer trust.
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
          "We had a great experience working with Crescentic Digital. Communication was fast and seamless, and they exceeded our expectations on the project deliverable. Our project involved a Custom Extend API Integration for Shopify Plus Bundles, and their expertise made the process smooth and efficient. We highly recommend them for Shopify Plus development and advanced integrations."
        }
        logoAlt={"XEBEC Logo"}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
