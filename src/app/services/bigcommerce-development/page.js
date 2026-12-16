import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/bigcommerce-development" },
  title: "Transform Your Store with BigCommerce Development | Crescentic Digital",
  description:
    " Boost sales with BigCommerce services. From store setup to BigCommerce API integration, delivering scalable, secure, and sales-driven solutions for success.",
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/bigcommerce-development",
  },
  keywords: [
    "bigcommerce development services ",
    "bigcommerce services ",
    "bigcommerce development ",
    "bigcommerce store ",
    "bigcommerce theme development ",
    "bigcommerce theme customization",
    "bigcommerce app development",
    "bigcommerce migration",
    "bigcommerce seo",
    "bigcommerce api ",
    "bigcommerce support (",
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
        heading="Transform Your Store with BigCommerce Development"
        paragraph="Boost your online business with our BigCommerce Development Services that deliver scalable solutions and custom designs for maximum results."
        buttonText="Request a Custom Quote"
        buttonLink="/contact#contact-section"
        imageSrc="/imgs/services/title-22-1.png"
        imageAlt="Custom Contact"
        reverse={true}
      />
      <TwoColumnSection
        heading="BigCommerce Services"
        paragraph="Our BigCommerce services cover store setup, custom design, migration, integrations, SEO and support, that deliver scalable, high-performing stores designed to enhance customer experience and drive consistent sales growth."
        imageSrc="/imgs/services/img-22-1.png"
        imageAlt="E-commerce Illustration"
        backgroundImage="/imgs/3d-bg.png"
        cards={[
          {
            image: "/imgs/services/bigcommerce/icon-1-1.png",
            title: "BigCommerce Store Setup",
            description:
              "We set up your BigCommerce store from scratch, ensuring it perfectly reflects your brand, audience, and goals. From product listings to secure checkout, every feature and detail is professionally managed.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-2.png",
            title: "BigCommerce Theme Development",
            description:
              "Our BigCommerce theme development gives your store a custom theme tailored to your brand identity. With mobile-friendly design, clean code, and modern features, we create an engaging store that truly stands out.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-3.png",
            title: "BigCommerce App Development",
            description:
              "We specialize in BigCommerce App Development, creating custom apps that add powerful features and integrations. From payments to automation, our solutions boost sales, streamline operations, and keep customers engaged.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-4.png",
            title: "BigCommerce Migration Services",
            description:
              "Switching to BigCommerce? Our BigCommerce migration services safely move products, customers, and orders from Shopify, Magento, WooCommerce, or others. We ensure zero data loss and no downtime issues.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-5.png",
            title: "BigCommerce Theme Customization",
            description:
              "Already using a theme? Our BigCommerce theme customization service adjusts layouts, colors, and features to match your brand. The result is a smooth shopping experience that improves customer satisfaction and conversions.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-6.png",
            title: "BigCommerce API Integration",
            description:
              "We provide BigCommerce API integration to connect your store with CRMs, ERPs, and third-party apps. This ensures smooth automation, accurate reporting, and efficient operations across your ecommerce business.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-7.png",
            title: "BigCommerce SEO Optimization",
            description:
              "Our BigCommerce SEO experts enhance visibility by optimizing structure, content, and product pages. Through tailored BigCommerce development services, we help stores rank higher, attract traffic, and boost conversions.",
          },
          {
            image: "/imgs/services/bigcommerce/icon-1-8.png",
            title: "BigCommerce Support Services",
            description:
              "With our reliable BigCommerce support, we keep your store updated, bug-free, and optimized. From troubleshooting to performance fixes, we ensure your store stays fast, secure, and ready for growth.",
          },
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading="Why Choose Crescentic Digital for BigCommerce Development?"
        paragraph="Choose us for trusted BigCommerce Development, delivering expert solutions, transparent processes, and long-term growth support."
        boxes={[
          {
            image: "/imgs/circle/circle-icon-88.png",
            title: "15+ Years of Ecommerce Expertise",
            description:
              "With 15+ years in ecommerce, we’ve built and scaled every kind of BigCommerce store. Our proven expertise provides quick, optimized, and high-performing stores tailored for diverse industries and long-term success.",
          },
          {
            image: "/imgs/circle/circle-icon-89.png",
            title: "Custom Design & Growth-Focused",
            description:
              "We create engaging designs through BigCommerce theme development, ensuring unique layouts, mobile-friendly features, and growth-driven designs. Every theme is built to improve conversions and scale smoothly as your business expands.",
            reverse: true,
          },
          {
            image: "/imgs/circle/circle-icon-90.png",
            title: "API-First Integrations",
            description:
              "From CRMs to payment systems, our experts deliver seamless BigCommerce API integrations that improve workflows, boost efficiency & your store connected. We provide flexible, smooth workflows that enhance efficiency while maintaining a seamless shopping.",
          },
          {
            image: "/imgs/circle/circle-icon-91.png",
            title: "Transparent, Agile Delivery",
            description:
              "With agile methods, we ensure transparency and timely delivery. Our BigCommerce development services use agile methods to ensure fast delivery, clear communication, and scalable solutions like custom BigCommerce apps that enhance your store.",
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
              "What makes Crescentic Digital’s BigCommerce Development Services unique?",
            answer:
              "Crescentic Digital delivers tailored services, including BigCommerce API solutions, custom design, and integrations. Our tailored solutions boost efficiency, sales, and scalability while being fully backed by proven industry expertise and client-focused success.",
          },
          {
            question:
              "How long does it take to build a BigCommerce website with Crescentic Digital?",
            answer:
              "Timelines depend on complexity, customizations, and integrations. As an experienced BigCommerce migration partner, Crescentic Digital provides structured roadmaps, seamless execution, and transparent communication, ensuring every project is delivered on time with premium quality.",
          },
          {
            question:
              " Can Crescentic Digital improve SEO for my BigCommerce store?",
            answer:
              "Absolutely! Our BigCommerce SEO strategies include keyword targeting, technical audits, and optimization. We focus on boosting search rankings, increasing organic visibility, and generating long-term traffic growth that converts visitors into loyal customers.",
          },
          {
            question:
              "Does Crescentic Digital provide ongoing support after launch?",
            answer:
              "Yes! Our BigCommerce support includes troubleshooting, upgrades, performance optimization, and updates. We keep your store secure, scalable, and conversion-ready while improving customer experience for lasting business growth after launch.",
          },
          {
            question: "Is Speech Recognition accurate? ",
            answer:
              "Yes, with advanced AI and machine learning, Speech Recognition can achieve high accuracy. We work to optimize solutions for clarity and precision in your specific environment.",
          },
          {
            question:
              "Can Crescentic Digital migrate my existing store to BigCommerce? ",
            answer:
              "Absolutely! Our BigCommerce migration services make moving your store stress-free, securely transferring products, customers, and data. With seamless setup, improved UI/UX, and smart integrations, we ensure zero downtime and growth-driven BigCommerce development services.",
          },
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  );
}
