import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/shopware-development" },
  title:
    "Shopware Development Services to Build and Scale | Crescentic Digital",
  description:
    " Drive growth with expert shopware development and performance optimization services to build scalable, high-performing, and SEO-friendly online stores.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/shopware-development",
  },
  keywords: [
    "shopware development services ",
    "shopware services",
    "shopware development",
    "custom woocommerce development ",
    "custom development",
    "shopware store",
    "shopware plugin",
    "shopware theme",
    "shopware migration",
    "performance optimization ",
    "shopware api ",
    "shopware seo",
  ],
};

import React from "react";
import ServicesBanner from "@/app/components/global-components/services-banner/servicesbanner";
import TwoColumnSection from "@/app/components/global-components/two-column/twocolumn";
import InlineBoxes from "@/app/components/global-components/inline-boxes/inlineboxes";
import Slider from "@/app/components/global-components/white-slider/slider1";
import FaqSection from "@/app/components/global-components/Q-A/faq";
import OrangeBar from "@/app/components/global-components/counter/Orangebar";
import CaseStudyBanner from "@/app/components/case-study-sec/casestudy";
import TestimonialCarousel from "@/app/components/global-components/testimonial-slider/Testimonialcarousel";
import BlogCards from "@/app/components/global-components/recent-blogs/blogcards";
import Contactsec from "@/app/components/global-components/contact-section/contact";
import GalaxySection from "@/app/components/global-components/galaxy-section/galaxysection";

export default function BigCommerceDevelopment() {
  return (
    <>
      <ServicesBanner
        bgImage="/imgs/services/services-main.avif"
        heading="Build, Scale, and Succeed with Shopware Development Services"
        paragraph="Grow your online store with our shopware development services, offering smooth design, smart features, and strong performance to drive lasting ecommerce success."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-28-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="Our Shopware Services"
        paragraph="Power your ecommerce growth with shopware services that cover planning, customization, design, and optimization, building high-performing stores that attract customers, increase sales, and scale effortlessly with your business."
        imageSrc="/imgs/services/img-28-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/shopware/icon-1-1.png",
            title: "Shopware Custom Development",
            description:
              "Looking for custom development that truly fits your business? We build tailored Shopware solutions with unique features and integrations, ensuring your online store delivers a seamless and memorable shopping experience.",
          },
          {
            image: "/imgs/services/shopware/icon-1-2.png",
            title: "Shopware Store Design",
            description:
              "Want a shopware store that wows your customers? Our creative team designs stunning stores with clean layouts, engaging visuals, and intuitive navigation that boost conversions and keep shoppers coming back.",
          },
          {
            image: "/imgs/services/shopware/icon-1-3.png",
            title: "Shopware Migration Services",
            description:
              "Thinking about switching platforms? Our shopware migration services move you from Magento, WooCommerce, Shopify, or others with secure data transfers and a smooth transition, ensuring zero disruptions to your business.",
          },
          {
            image: "/imgs/services/shopware/icon-1-4.png",
            title: "Shopware Performance Optimization",
            description:
              "Speed matters in ecommerce. With our performance optimization services as part of our expert shopware development services, your store loads faster, ranks higher, and delivers smoother experiences that increase engagement and boost sales significantly.",
          },
          {
            image: "/imgs/services/shopware/icon-1-5.png",
            title: " Shopware Plugin Development",
            description:
              "Need extra features for your store? Our shopware plugin development services extend functionality with payment solutions and advanced options, integrating smoothly to enhance usability and support your business growth.",
          },
          {
            image: "/imgs/services/shopware/icon-1-6.png",
            title: "Shopware Theme Customization",
            description:
              "Make your brand unforgettable with a shopware theme customized just for you. We deliver consistent branding, responsive layouts, and optimized visuals that create a professional look and increase sales.",
          },
          {
            image: "/imgs/services/shopware/icon-1-7.png",
            title: "Shopware API Integration",
            description:
              "Simplify your operations with secure shopware api integrations. We connect your store to CRMs, ERPs, and payment gateways, streamlining workflows and ensuring a seamless and efficient shopping experience.",
          },
          {
            image: "/imgs/services/shopware/icon-1-8.png",
            title: "Shopware SEO Optimization",
            description:
              "Struggling to get noticed online? Our shopware seo services improve visibility through keyword targeting and technical enhancements, helping your store rank higher, attract traffic, and increase sales effortlessly.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for Shopware Development?"
        paragraph="We deliver professional shopware development that combines creativity, strategy, and technology. Our expert team ensures your ecommerce store is optimized for growth, customer satisfaction, and long-term scalability."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-112.png",
            title: "Decade of Shopware Expertise",
            description:
              "With years of Shopware experience, we have crafted successful ecommerce stores across industries, combining technical knowledge with custom development to deliver measurable, scalable, and sustainable results for every business.",
          },
          {
            image: "/imgs/circle/circle-icon-113.png",
            title: "Scalable and Flexible Solutions",
            description:
              "We build a scalable shopware store that evolves with your business. Whether expanding product ranges or targeting new markets, our solutions adapt smoothly without compromising performance, reliability, or long-term growth.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-114.png",
            title: "Conversion-Focused Design Approach",
            description:
              "Our design approach focuses on maximizing conversions. From intuitive navigation to mobile responsiveness, we ensure every element of your store supports results-driven strategies powered by smart performance optimization.",
          },
          {
            image: "/imgs/circle/circle-icon-115.png",
            title: " Reliable Post-Launch Support",
            description:
              "Our commitment doesn’t end at launch. We provide ongoing support, regular updates, and improvements, ensuring your shopware seo stays aligned with growth while keeping your store secure, functional, and competitive.",
            reverse: true,
          },
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading="What People Ask Frequently"
        faqs={[
          {
            question:
              "Why should I choose shopware development over other platforms?",
            answer:
              "Shopware offers flexibility, scalability, and advanced ecommerce features. Our shopware development services ensure tailored solutions, strong performance, and long-term support to grow your online business effectively and sustainably.",
          },
          {
            question: "How long does it take to develop a Shopware store?",
            answer:
              "Timelines depend on features and complexity. Basic stores may take 4–6 weeks, while advanced builds require more time. We also customize elements like shopware theme to match your brand.",
          },
          {
            question: " What’s included in your Shopware development services?",
            answer:
              "Our services include design, development, shopware plugin creation, SEO, integrations, migration, and support. We provide end-to-end solutions tailored to your business and customer requirements.",
          },
          {
            question: "Can I migrate my existing store to Shopware?",
            answer:
              "Yes, we provide secure shopware migration services that transfer data, products, customers, and design elements seamlessly, ensuring zero downtime and delivering a fully functional new store ready for business growth.",
          },
          {
            question:
              "Do you provide ongoing maintenance and support for Shopware?",
            answer:
              "Absolutely. We deliver continuous maintenance, frequent updates, bug fixes, and reliable shopware api integrations, ensuring your store stays secure, high-performing, and fully aligned with evolving ecommerce trends and industry standards.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
