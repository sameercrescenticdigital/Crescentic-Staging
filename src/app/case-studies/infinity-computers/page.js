import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
import HeroCaseBanner from "@/app/components/global-components/hero-case-banner/herobanner";
import React from "react";
import OrangeBar2 from "@/app/components/global-components/orange-bar2/orangebar2";
import Image from "next/image";
import Testimonials from "@/app/components/global-components/Testimonials/Testimonials";

import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import VideoThumbnail from "@/app/components/case-study-sec/video-section";
import Blogsection from "@/app/components/case-study-sec/blog-section";
import ArticleSchema from "@/app/components/global-components/article-schema/ArticleSchema";

export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/case-studies/infinity-computers" },
  title: "Infinity Computers Shopify Case Study | Crescentic Digital",
  description:
    "See how Crescentic Digital built a custom Shopify 2.0 storefront for Infinity Computers with pixel-perfect design, dynamic content, and responsive UX.",
  alternates: {
    canonical:
      "https://www.crescenticdigital.com/case-studies/infinity-computers",
  },
  keywords: ["Infinity Computers", "Case Study", "E-commerce"],
};

export default function CasestudyPage() {
  const customCounters = [
    { label: "Custom Shopify Development", target: 100, suffix: "%" },
    { label: "Shopify Theme Architecture", target: 2, suffix: ".0" },
    { label: "Responsive Device Types", target: 3, suffix: "" },
    {
      label: "Code Changes for Routine Content Updates",
      target: 0,
      suffix: "",
    },
  ];
  return (
    <>
      <ArticleSchema meta={metadata} image="/imgs/case-study/infinity-computers-img.webp" type="Article" />
      <HeroCaseBanner
        title="INFINITY COMPUTERS"
        subtitle="Case Study"
        industry="Industry: Consumer Electronics & Computer Hardware"
        description=""
        platform=""
        projectType=""
        Multilingual=""
        imageSrc="/imgs/case-study/infinity-computers-img.webp"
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
                Infinity Computers required a completely new Shopify storefront
                built from the ground up, with a strong emphasis on design
                precision, functionality, and user experience. The client had a
                clear vision for how the store should look and feel, paying
                close attention to even the smallest design details.
              </p>

              {/* Image 1 */}
              {/* <Image
                src="/imgs/case-study/1010sleep-challenge-img.webp"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              /> */}
              <VideoThumbnail videoSrc="/imgs/case-study/Infinity Computers Video_compressed.mp4" />

              {/* Paragraph 2 */}
              <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The key challenge was to translate that vision into a fully
                functional Shopify experience while maintaining pixel-perfect
                consistency across the entire website. Additionally, the store
                needed a flexible content management structure that would allow
                the client to independently manage and update website content,
                dynamic fields, and other store elements after launch.
              </p>
              {/* <p className="text-base md:text-lg mb-6" data-aos="fade-up">
                The main challenge was to make product information easier to
                understand, establish a clearer distinction between subscription
                and one-time purchases, and reduce friction throughout the
                buying journey, particularly on mobile devices.
              </p> */}
              <Image
                src="/imgs/case-study/infinit-computers-after-video.webp"
                width={1300}
                height={900}
                alt="Hero Image"
                data-aos="fade-up"
                className="object-cover w-full rounded-xl mb-6"
              />
              {/* Two Column Images */}
              {/* <div className="flex flex-col md:flex-row md:items-start gap-8 max-w-7xl mx-auto">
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
              </div> */}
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
                className="text-3xl md:text-4xl font-bold mb-6 text-center"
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
                  We developed the Infinity Computers Shopify store from
                  scratch, transforming the client's design vision into a
                  polished, fully functional eCommerce experience.
                </p>

                <p>
                  With the client's strong attention to detail, we followed a
                  precision-focused development approach, ensuring every
                  component was implemented as intended. Beyond the visual
                  experience, we also developed a ready-to-use Shopify 2.0 theme
                  with a flexible architecture, giving the client greater
                  control over ongoing store management.
                </p>

                {/* <ul
                  className="grid grid-cols-1  gap-8 mb-8 list-disc list-outside pl-5"
                  data-aos="fade-up"
                >
                  <li>
                    <b>Subscription optimization:</b> Redesigned the product
                    page subscription section to prioritize Subscribe & Save and
                    clarify the difference between subscription and one-time
                    purchases.
                  </li>
                </ul> */}
              </div>

              {/* Img */}
              <div
                className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5"
                data-aos="fade-up"
              >
                <Image
                  src="/imgs/case-study/infinity-solution-1.webp"
                  alt="case study"
                  width={1300}
                  height={900}
                  className="w-full h-full rounded-2xl object-contain"
                />
                <Image
                  src="/imgs/case-study/infinity-solution-2.webp"
                  alt="case study"
                  width={1300}
                  height={900}
                  className="w-full h-full rounded-2xl object-contain"
                />
              </div>
              {/* Solution Highlights */}
              <ul
                className="grid grid-cols-1 mt-0 space-y-1 text-base md:text-lg leading-relaxed gap-0 mb-8 mt-6 list-disc list-outside pl-5"
                data-aos="fade-up"
              >
                <li>
                  <strong>Custom Shopify Development:</strong> Built the
                  storefront from the ground up, tailoring its structure,
                  layouts, and functionality to the project's requirements.
                </li>
                <li>
                  <strong>Pixel-Perfect Implementation:</strong> Carefully
                  replicated design specifications, paying close attention to
                  spacing, typography, alignments, colors, and visual
                  consistency.
                </li>
                <li>
                  <strong>Shopify 2.0 Theme Development:</strong> Created a
                  reusable, ready-to-use theme structure that supports flexible
                  customization and future enhancements.
                </li>
                <li>
                  <strong>Dynamic Content Integration:</strong> Implemented
                  Shopify metafields and metaobjects to allow the client to
                  manage dynamic website content, product information, and other
                  configurable fields independently.
                </li>
                <li>
                  <strong>Easy Backend Management:</strong> Structured the theme
                  so the client can update content and manage dynamic elements
                  directly through Shopify's admin panel without needing code
                  changes for routine updates.
                </li>
                <li>
                  <strong>Responsive Design:</strong> Optimized the storefront
                  across desktop, tablet, and mobile screen sizes.
                </li>
                <li>
                  <strong>Detail-Oriented Execution:</strong> Refined individual
                  sections and UI elements through multiple iterations to meet
                  the client's expectations.
                </li>
              </ul>

              <p className="mt-2 space-y-4 text-base md:text-lg leading-relaxed">
                The result was more than just a visually accurate Shopify
                storefront. We delivered a flexible, scalable, and
                easy-to-manage eCommerce solution that gives the client complete
                control over ongoing content updates while preserving the
                original design vision.
              </p>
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
                  A fully custom-built Shopify storefront that combines
                  pixel-perfect design execution with a flexible, easy-to-manage
                  eCommerce infrastructure.
                </p>

                <ul className="grid grid-cols-1  gap-0 mb-8 list-disc list-outside pl-8">
                  <li>
                    <strong>100% Custom Development</strong> – Storefront
                    developed from scratch on Shopify.
                  </li>
                  <li>
                    <strong>Pixel-Perfect Execution</strong> – Design elements
                    carefully implemented to match the intended layouts.
                  </li>
                  <li>
                    <strong>Shopify 2.0 Theme Architecture</strong> – A
                    ready-to-use, customizable theme built for long-term
                    flexibility.
                  </li>
                  <li>
                    <strong>Dynamic Content Management</strong> – Client can
                    independently manage metafields, metaobjects, and dynamic
                    content.
                  </li>
                  <li>
                    <strong>Responsive Experience</strong> – Consistent
                    presentation across desktop, tablet, and mobile devices.
                  </li>
                  <li>
                    <strong>Simplified Store Management</strong> – Flexible
                    backend structure that makes future content updates easier
                    without requiring ongoing developer involvement.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <OrangeBar2 counters={customCounters} heading="" />
      </>
      <Testimonials
        bgColor="bg-black"
        textColor="text-white"
        name="Infinity Computers"
        logo="/imgs/case-study/infinity-logo.webp"
        // className={"min-h-[400px]"}
        review={
          " Working with Crescentic Digital on our Shopify website was a great experience. They brought our vision to life with excellent attention to detail, a clean design, and a fully customized, easy-to-manage store. Professional, responsive, and highly skilled. Highly recommended! "
        }
        logoAlt={"Infinity Computers Logo"}
      />
      {/* <BlogCards /> */}
      <Blogsection />
      <Contactsec />
    </>
  );
}
